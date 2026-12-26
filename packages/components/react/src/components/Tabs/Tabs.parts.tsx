import { HeadlessTabs } from '@kiskadee/react-headless/tabs';
import { forwardRef, type ReactNode } from 'react';
import { resolveRegionPaint } from '../../shared/class-resolution/regionPaint.ts';
import { SurfaceContextProvider } from '../../shared/contexts/SurfaceContext.tsx';
import { useRegionSurface } from '../../shared/contexts/useRegionSurface.ts';
import {
  DEFAULT_EMPHASIS,
  joinClassNames,
  resolveIconClassName,
  resolveLabelClassName,
  resolveTabsPaintInput,
  resolveTriggerClassName,
  tabsColorFallback
} from './Tabs.class-names';
import { TabsTabContextProvider, useTabsTabContext, useTabsVisualContext } from './Tabs.context.ts';
import { getTabsSlot } from './Tabs.structural.ts';
import type {
  TabsContentProps,
  TabsIconProps,
  TabsLabelProps,
  TabsTabContextValue,
  TabsTabProps
} from './Tabs.types';

/**
 * What
 *     Renders the inner tab content wrapper, either from custom children or from icon/label.
 * Why
 *     Tabs support both fully custom tab content and the shorthand `icon` plus `label` API,
 *     so this normalizes both paths into one measured content slot.
 */
export function TabsSlotContent({
  children,
  disabled,
  label,
  icon
}: Pick<TabsTabProps, 'children' | 'disabled' | 'label' | 'icon'>) {
  const { structural, barPaint, barSurface, elements, variant, emphasis, intent } =
    useTabsVisualContext();
  const { isSelected } = useTabsTabContext();
  const paintElement = variant === 'bridge' && isSelected ? elements.e5 : elements.e2;
  const paint = resolveRegionPaint(
    paintElement,
    {
      ...resolveTabsPaintInput(paintElement, intent, emphasis, barSurface),
      emphasis: emphasis ?? DEFAULT_EMPHASIS,
      surfaceContext: barSurface,
      selected: isSelected,
      // A controlled selection can retain its selected shell while disabled.
      disabled: disabled && !isSelected
    },
    tabsColorFallback
  );
  const surface = useRegionSurface('tabs', 'e2', { ...paint, variant, parent: barPaint });

  return (
    <span className={joinClassNames('k-tab-x1', getTabsSlot(structural, 'x1'))}>
      <SurfaceContextProvider value={surface}>
        {children ? (
          children
        ) : (
          <>
            {icon ? <TabsIconBase>{icon}</TabsIconBase> : null}
            {label ? <TabsLabelBase>{label}</TabsLabelBase> : null}
          </>
        )}
      </SurfaceContextProvider>
    </span>
  );
}

/**
 * What
 *     Resolves the selected state and trigger className for one tab value.
 * Why
 *     `Tabs.Tab` should stay focused on rendering, so selection and class assembly live in a
 *     small reusable hook.
 */
export function useTabsTabState({
  value,
  className,
  disabled,
  status
}: Pick<TabsTabProps, 'value' | 'className' | 'disabled' | 'status'>) {
  const {
    selected,
    barSurface,
    scale,
    intent,
    emphasis,
    classNames,
    elements,
    structural,
    tabWidth,
    tabShape,
    variant
  } = useTabsVisualContext();
  const isSelected = selected === value;

  return {
    isSelected,
    triggerClassName: resolveTriggerClassName({
      surfaceContext: barSurface,
      structural,
      elements,
      classNames,
      scale,
      intent,
      emphasis,
      tabWidth,
      tabShape,
      variant,
      selected: isSelected,
      disabled,
      status,
      className
    })
  };
}

/**
 * What
 *     Wraps tab children with the per-tab selected-state context provider.
 * Why
 *     Tab descendants need a trigger scope. The selected state stays available for tab-owned
 *     descendants, while label/icon styling now reacts through the trigger's projected state.
 */
export function withTabsTabContext(isSelected: boolean, children: ReactNode) {
  const tabContext = { isSelected } satisfies TabsTabContextValue;
  return <TabsTabContextProvider value={tabContext}>{children}</TabsTabContextProvider>;
}

/**
 * What
 *     Renders the shared visual tab trigger on top of the headless `Tab` primitive.
 * Why
 *     All Tabs variants reuse the same trigger composition, so this keeps tab markup and state
 *     wiring in one shared part.
 */
export function TabsTabBase({
  value,
  className,
  status,
  label,
  icon,
  children,
  ...restProps
}: TabsTabProps) {
  const { isSelected, triggerClassName } = useTabsTabState({
    value,
    className,
    disabled: restProps.disabled,
    status
  });

  return (
    <HeadlessTabs.Tab {...restProps} value={value} className={triggerClassName}>
      {withTabsTabContext(
        isSelected,
        <TabsSlotContent label={label} icon={icon} disabled={restProps.disabled}>
          {children}
        </TabsSlotContent>
      )}
    </HeadlessTabs.Tab>
  );
}

/**
 * What
 *     Renders the shared label slot.
 * Why
 *     Tabs variants can style labels differently through schema classes, while selected styling
 *     flows from the trigger scope instead of marking the label as selected.
 */
export const TabsLabelBase = forwardRef<HTMLSpanElement, TabsLabelProps>(function TabsLabelBase(
  { className, children, ...props },
  ref
) {
  useTabsTabContext();
  const { scale, intent, emphasis, classNames, elements, structural, barSurface } =
    useTabsVisualContext();

  const labelClassName = resolveLabelClassName({
    surfaceContext: barSurface,
    structural,
    elements,
    classNames,
    scale,
    intent,
    emphasis,
    className
  });

  return (
    <span ref={ref} className={labelClassName} {...props}>
      {children}
    </span>
  );
});

/**
 * What
 *     Renders the shared icon slot.
 * Why
 *     Icons follow the same compound contract across line, box, and dot, while selected styling
 *     flows from the trigger scope instead of marking the icon as selected.
 */
export const TabsIconBase = forwardRef<HTMLSpanElement, TabsIconProps>(function TabsIconBase(
  { className, children, 'aria-hidden': ariaHidden = true, ...props },
  ref
) {
  useTabsTabContext();
  const { scale, intent, emphasis, classNames, elements, structural, barSurface } =
    useTabsVisualContext();

  const iconClassName = resolveIconClassName({
    surfaceContext: barSurface,
    structural,
    elements,
    classNames,
    scale,
    intent,
    emphasis,
    className
  });

  return (
    <span ref={ref} className={iconClassName} aria-hidden={ariaHidden} {...props}>
      {children}
    </span>
  );
});

/**
 * What
 *     Renders the shared content panel wrapper on top of the headless `Content` primitive.
 * Why
 *     Tabs panels reuse one headless implementation, while the structural class now comes from
 *     the active variant descriptor instead of a generic extra-node selector.
 */
export function TabsContentBase(props: TabsContentProps) {
  const { structural } = useTabsVisualContext();

  return (
    <HeadlessTabs.Content
      {...props}
      className={joinClassNames(getTabsSlot(structural, 'x4'), 'k-foc', props.className)}
    />
  );
}
