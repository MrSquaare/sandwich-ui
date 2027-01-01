import type { ComponentProps, ElementType } from "react";

export type ExtendedComponentProps<T extends ElementType, Props extends object = object> = Omit<
  ComponentProps<T>,
  keyof Props
> &
  Props;

export const getComponentName = (component: ElementType) => {
  if (typeof component === "string") {
    return component;
  }

  const names = [component.displayName, component.name];

  return names.find((name) => name !== undefined && name !== "") ?? "Component";
};

export const resolveClassName = (props: object): string | undefined => {
  if (!("className" in props) || typeof props.className !== "string") {
    return undefined;
  }

  return props.className;
};
