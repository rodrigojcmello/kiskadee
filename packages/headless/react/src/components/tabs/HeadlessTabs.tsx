import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  KeyboardEvent,
  ReactNode,
  RefObject
} from 'react';
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState
} from 'react';
import { useControllableState } from '../../internal/controllable-state.ts';

// -------------------------------------------------------------------------------------------------
// Types
// -------------------------------------------------------------------------------------------------

type TabsRootDivProps = Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'className'>;

export type TabsRootProps = TabsRootDivProps & {
  children?: ReactNode;
  value?: string; // controlled selected tab id
  defaultValue?: string; // initial selected tab id for uncontrolled mode
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  activationMode?: 'automatic' | 'manual'; // automatic: focus changes selection; manual: Enter/Space selects
  idPrefix?: string;
  /**
   * Class names by compact element keys:
   * - e1: Tabs root container (div)
   * - e2: Tab bar (role=tablist)
   * - e3: Tab button (role=tab) — rest state
   * - e3a: Tab button (role=tab) — selected state
   * - e4: Tab content (role=tabpanel)
   * - e5: Tab active indicator (optional)
   */
  classNames?: Partial<Record<'e1' | 'e2' | 'e3' | 'e3a' | 'e4' | 'e5', string>>;
};

export type TabsBarProps = Pick<
  ComponentPropsWithoutRef<'div'>,
  'aria-label' | 'aria-labelledby' | 'onKeyDown'
> & {
  children?: ReactNode;
  className?: string;
};

export type TabsTabProps = Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'className' | 'type' | 'role' | 'aria-label'
> & {
  value: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export type TabsContentProps = {
  tabIndex?: number;
  value: string;
  children?: ReactNode;
  className?: string;
};

export type TabsIndicatorProps = Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'className'> & {
  className?: string;
};

// -------------------------------------------------------------------------------------------------
// Context
// -------------------------------------------------------------------------------------------------

type TabsContextValue = {
  selected: string | undefined;
  setSelected: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  activationMode: 'automatic' | 'manual';
  baseId: string;
  classNames?: TabsRootProps['classNames'];
  revision: number;
  tabStop: string | undefined;
  setFocused: (value: string | undefined) => void;
  registerTab: (value: string, node: HTMLButtonElement | null) => void;
  tabRefs: RefObject<Map<string, HTMLButtonElement>>;
  listRef: RefObject<HTMLDivElement | null>;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs.Root');
  }
  return context;
}

// -------------------------------------------------------------------------------------------------
// Root Element
// -------------------------------------------------------------------------------------------------

// Public presentation adapters read the committed value without mirroring it locally.
function useSelectedValue() {
  return useTabsContext().selected;
}

function enabledTabs(list: HTMLDivElement) {
  // Keyed children can move without remounting. Exclude any nested lists.
  return Array.from(
    list.querySelectorAll<HTMLButtonElement>('[role="tab"][data-tab-value]')
  ).filter(
    (tab) =>
      tab.closest('[role="tablist"]') === list &&
      !tab.disabled &&
      tab.getAttribute('aria-disabled') !== 'true'
  );
}

function TabsRoot({
  children,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  activationMode = 'manual',
  idPrefix,
  classNames,
  ...rootDivProps
}: TabsRootProps) {
  const internalId = useId();
  const baseId = idPrefix ?? `tabs-${internalId}`;

  const [selected, commit] = useControllableState<string | undefined>({ value, defaultValue });
  const [focused, setFocused] = useState<string>();
  const [fallbackEntry, setFallbackEntry] = useState<string>();
  const restoringFocus = useRef(false);
  const detachedFocus = useRef<string | undefined>(undefined);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const listRef = useRef<HTMLDivElement | null>(null);
  const [revision, changed] = useReducer((n: number) => n + 1, 0);
  const registerTab = useCallback((key: string, node: HTMLButtonElement | null) => {
    if (node) tabRefs.current.set(key, node);
    else {
      const previous = tabRefs.current.get(key);
      if (previous && previous.ownerDocument.activeElement === previous)
        detachedFocus.current = key;
      tabRefs.current.delete(key);
    }
    changed();
  }, []);

  const setSelected = useCallback(
    (next: string) => {
      if (next === selected || restoringFocus.current) return;
      commit(next);
      onValueChange?.(next);
    },
    [commit, onValueChange, selected]
  );

  // Consumers may defer a controlled update. Only request a given repair once.
  const lastRepair = useRef<{ from: string; to: string } | undefined>(undefined);
  useLayoutEffect(() => {
    const list = listRef.current;
    // An empty initial bar may still be waiting for its first batch of triggers.
    // After registration, removing the last trigger must clear a local selection.
    if (!list || (revision === 0 && tabRefs.current.size === 0)) return;
    const enabled = (key: string | undefined) => {
      const node = key === undefined ? undefined : tabRefs.current.get(key);
      return node && !node.disabled && node.getAttribute('aria-disabled') !== 'true'
        ? node
        : undefined;
    };
    const current = enabled(selected);
    const fallback = current ?? enabledTabs(list)[0];
    const next = fallback?.dataset.tabValue;
    // Only an unavailable controlled key needs a separate keyboard entry point.
    setFallbackEntry(value !== undefined && !current ? next : undefined);
    if (current || next === undefined || selected === undefined) {
      lastRepair.current = undefined;
      if (value === undefined && selected !== next) commit(next);
    } else if (lastRepair.current?.from !== selected || lastRepair.current.to !== next) {
      lastRepair.current = { from: selected, to: next };
      setSelected(next);
    }
    // A presentation change may replace a focused trigger without changing its key.
    const detached = detachedFocus.current;
    detachedFocus.current = undefined;
    const focusedTab = enabled(focused);
    if (focused !== undefined && (!focusedTab || detached === focused)) {
      if (!focusedTab) setFocused(undefined);
      const destination = focusedTab ?? fallback;
      const active = list.ownerDocument.activeElement;
      if (destination && (active === list.ownerDocument.body || list.contains(active))) {
        // Focus follows reconciliation, it must not activate the replacement again.
        restoringFocus.current = true;
        try {
          destination.focus();
        } finally {
          restoringFocus.current = false;
        }
      }
    }
  }, [revision, focused, selected, value, commit, setSelected]);

  const tabStop = focused ?? fallbackEntry ?? selected;
  const contextValue = useMemo<TabsContextValue>(
    () => ({
      selected,
      setSelected,
      orientation,
      activationMode,
      baseId,
      classNames,
      revision,
      tabStop,
      setFocused,
      registerTab,
      tabRefs,
      listRef
    }),
    [
      selected,
      setSelected,
      orientation,
      activationMode,
      baseId,
      classNames,
      revision,
      tabStop,
      registerTab
    ]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={classNames?.e1} {...rootDivProps}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

// -------------------------------------------------------------------------------------------------
// Bar Element
// -------------------------------------------------------------------------------------------------

const TabsBar = forwardRef<HTMLDivElement, TabsBarProps>(function TabsBar(
  { children, className, onKeyDown: onConsumerKeyDown, ...label },
  forwardedRef
) {
  const { orientation, classNames, listRef } = useTabsContext();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onConsumerKeyDown?.(event);
    if (event.defaultPrevented) return;
    const horizontal = orientation === 'horizontal';
    const nextKey = horizontal ? 'ArrowRight' : 'ArrowDown';
    const previousKey = horizontal ? 'ArrowLeft' : 'ArrowUp';
    const key = event.key;
    if (
      key !== nextKey &&
      key !== previousKey &&
      key !== 'Home' &&
      key !== 'End' &&
      key !== 'Enter' &&
      key !== ' '
    )
      return;
    const tabs = enabledTabs(event.currentTarget);
    if (!(event.target instanceof HTMLButtonElement)) return;
    const index = tabs.indexOf(event.target);
    if (index === -1) return;
    event.preventDefault();
    if (key === 'Enter' || key === ' ') {
      // Use the same cancelable activation path as a pointer.
      tabs[index]?.click();
      return;
    }
    const target =
      key === 'Home'
        ? 0
        : key === 'End'
          ? tabs.length - 1
          : (index + (key === nextKey ? 1 : -1) + tabs.length) % tabs.length;
    // Automatic activation is handled only by focus.
    tabs[target]?.focus();
  }

  const listClassName = className ?? classNames?.e2;

  return (
    <div
      ref={(node) => {
        listRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
          return;
        }
        if (forwardedRef) {
          forwardedRef.current = node;
        }
      }}
      {...label}
      role="tablist"
      aria-orientation={orientation}
      className={listClassName}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  );
});

// -------------------------------------------------------------------------------------------------
// Tab Element
// -------------------------------------------------------------------------------------------------

function TabsTab({
  value,
  children,
  className,
  disabled = false,
  accessibilityLabel,
  onClick,
  onFocus,
  onMouseDown,
  onMouseUp,
  onBlur,
  ...buttonProps
}: TabsTabProps) {
  const {
    selected,
    setSelected,
    activationMode,
    classNames,
    baseId,
    registerTab,
    tabStop,
    setFocused
  } = useTabsContext();
  // Native button focus from a press occurs before the cancelable click.
  const pointerFocus = useRef(false);
  const ref = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    registerTab(value, ref.current);
    return () => registerTab(value, null);
  }, [registerTab, value, disabled]);

  const isSelected = selected === value;

  const triggerClassName =
    className ?? (isSelected ? (classNames?.e3a ?? classNames?.e3 ?? '') : (classNames?.e3 ?? ''));

  return (
    <button
      {...buttonProps}
      ref={ref}
      id={`${baseId}-tab-${value}`}
      data-tab-value={value}
      role="tab"
      type="button"
      className={triggerClassName}
      aria-label={accessibilityLabel}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      tabIndex={!disabled && tabStop === value ? 0 : -1}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        pointerFocus.current = !event.defaultPrevented;
      }}
      onMouseUp={(event) => {
        pointerFocus.current = false;
        onMouseUp?.(event);
      }}
      onFocus={(event) => {
        if (disabled) return;
        const fromPointer = pointerFocus.current;
        pointerFocus.current = false;
        setFocused(value);
        onFocus?.(event);
        if (!fromPointer && !event.defaultPrevented && activationMode === 'automatic') {
          setSelected(value);
        }
      }}
      onBlur={(event) => {
        pointerFocus.current = false;
        setFocused(undefined);
        onBlur?.(event);
      }}
      onClick={(event) => {
        if (disabled) return;
        pointerFocus.current = false;
        onClick?.(event);
        if (!event.defaultPrevented) setSelected(value);
      }}
    >
      {children}
    </button>
  );
}

// -------------------------------------------------------------------------------------------------
// Indicator Element
// -------------------------------------------------------------------------------------------------

type IndicatorRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

const MIN_INDICATOR_MOTION_MS = 120;
const MAX_INDICATOR_MOTION_MS = 320;
const INDICATOR_MOTION_FACTOR = 0.35;

function computeIndicatorMotionMs(previous: IndicatorRect | null, next: IndicatorRect): number {
  if (!previous) return 0;
  const delta = Math.max(
    Math.abs(next.x - previous.x),
    Math.abs(next.y - previous.y),
    Math.abs(next.width - previous.width),
    Math.abs(next.height - previous.height)
  );
  const raw = Math.round(MIN_INDICATOR_MOTION_MS + delta * INDICATOR_MOTION_FACTOR);
  return Math.max(MIN_INDICATOR_MOTION_MS, Math.min(MAX_INDICATOR_MOTION_MS, raw));
}

function TabsIndicator({ className, style, ...indicatorDivProps }: TabsIndicatorProps) {
  const { selected, orientation, classNames, listRef, tabRefs, revision } = useTabsContext();
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const previousRectRef = useRef<IndicatorRect | null>(null);

  const updateRect = useCallback(() => {
    const listEl = listRef.current;
    if (!selected) {
      previousRectRef.current = null;
      if (listEl) {
        listEl.style.setProperty('--k-tab-dur', '0ms');
      }
      setRect(null);
      return;
    }

    const selectedTab = tabRefs.current.get(selected);
    if (!listEl || !selectedTab) {
      previousRectRef.current = null;
      setRect(null);
      return;
    }

    const listRect = listEl.getBoundingClientRect();
    const tabRect = selectedTab.getBoundingClientRect();

    const nextRect = {
      x: tabRect.left - listRect.left + listEl.scrollLeft,
      y: tabRect.top - listRect.top + listEl.scrollTop,
      width: tabRect.width,
      height: tabRect.height
    };
    const motionMs = computeIndicatorMotionMs(previousRectRef.current, nextRect);
    listEl.style.setProperty('--k-tab-dur', `${motionMs}ms`);
    previousRectRef.current = nextRect;

    setRect(nextRect);
  }, [selected, listRef, tabRefs]);

  useEffect(() => {
    updateRect();
  }, [updateRect, revision]);

  useEffect(() => {
    const listEl = listRef.current;
    const selectedTab = selected ? tabRefs.current.get(selected) : null;
    if (!listEl || !selectedTab) return;

    const handleWindowResize = () => updateRect();
    listEl.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', handleWindowResize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateRect());
      resizeObserver.observe(listEl);
      resizeObserver.observe(selectedTab);
    }

    return () => {
      listEl.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', handleWindowResize);
      resizeObserver?.disconnect();
    };
  }, [selected, updateRect, listRef, tabRefs]);

  const indicatorClassName = className ?? classNames?.e5;

  const indicatorStyle: CSSProperties = {
    top: 0,
    ...(rect
      ? {
          ['--k-tab-x' as const]: `${rect.x}px`,
          ['--k-tab-y' as const]: `${rect.y}px`,
          ['--k-tab-w' as const]: `${rect.width}px`,
          ['--k-tab-h' as const]: `${rect.height}px`
        }
      : {}),
    ...style
  };

  return (
    <div
      aria-hidden="true"
      data-orientation={orientation}
      data-visible={rect ? true : undefined}
      hidden={!rect}
      className={indicatorClassName}
      style={indicatorStyle}
      {...indicatorDivProps}
    />
  );
}

// -------------------------------------------------------------------------------------------------
// Content Element
// -------------------------------------------------------------------------------------------------

function TabsContent({ value, children, className, tabIndex = 0 }: TabsContentProps) {
  const { selected, classNames, baseId } = useTabsContext();

  const isSelected = selected === value;
  const panelClassName = className ?? classNames?.e4;

  return (
    <div
      role="tabpanel"
      tabIndex={tabIndex}
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={!isSelected}
      className={panelClassName}
    >
      {isSelected ? children : null}
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// Export
// -------------------------------------------------------------------------------------------------

export const HeadlessTabs = {
  useSelectedValue,
  Root: TabsRoot,
  Bar: TabsBar,
  Tab: TabsTab,
  Content: TabsContent,
  Indicator: TabsIndicator
};
