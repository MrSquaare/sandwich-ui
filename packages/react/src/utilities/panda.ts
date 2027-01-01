import type {
  RecipeRuntimeFn,
  SlotRecipeRuntimeFn,
  SlotRecord,
} from "@sandwich-ui/core/types";

import { cx } from "@sandwich-ui/core/css";
import {
  type ComponentProps,
  type ComponentRef,
  createContext,
  createElement,
  type ElementType,
  forwardRef,
  useContext,
} from "react";

import { type ExtendedComponentProps, getComponentName } from "./react";

export type Recipe = ((props?: object) => string) &
  Pick<RecipeRuntimeFn, "splitVariantProps" | "variantMap">;

export type VariantProps<TRecipe extends { variantMap: object }> = {
  [
    K in keyof TRecipe["variantMap"]
  ]?: TRecipe["variantMap"][K] extends (infer TValue)[] ? TValue : never;
};

export const createRecipeComponent = <
  TRecipe extends Recipe,
  TElement extends ElementType,
>(
  recipe: TRecipe,
  element: TElement,
  displayName = `Recipe(${getComponentName(element)})`,
) => {
  const Component = forwardRef<
    ComponentRef<TElement>,
    ExtendedComponentProps<TElement, VariantProps<TRecipe>>
  >((props, ref) => {
    const [variantProps, restProps] = recipe.splitVariantProps(props);
    const className = cx(
      recipe(variantProps),
      "className" in restProps ? String(restProps["className"]) : undefined,
    );

    return createElement(element, {
      ...restProps,
      className,
      ref,
    });
  });

  Component.displayName = displayName;

  return Component;
};

export type SlotRecipe<S extends string = string> = ((
  props?: object,
) => Record<S, string>) &
  Pick<SlotRecipeRuntimeFn<S>, "splitVariantProps" | "variantMap">;

export const createSlotRecipeComponentFactory = <
  TSlot extends string,
  TRecipe extends SlotRecipe<TSlot>,
>(
  recipe: SlotRecipe<TSlot> & TRecipe,
) => {
  const StylesContext = createContext({} as SlotRecord<TSlot, string>);

  const createProviderComponent = <TElement extends ElementType>(
    element: TElement,
    slot: TSlot,
    displayName = `SlotRecipeProvider(${getComponentName(element)})`,
  ) => {
    const Component = forwardRef<
      ComponentRef<TElement>,
      ExtendedComponentProps<TElement, VariantProps<TRecipe>>
    >((props, ref) => {
      const [variantProps, restProps] = recipe.splitVariantProps(props);
      const styles = recipe(variantProps);
      const className = cx(
        styles[slot],
        "className" in restProps ? String(restProps["className"]) : undefined,
      );

      return createElement(
        StylesContext.Provider,
        {
          value: styles,
        },
        createElement(element, {
          ...restProps,
          className,
          ref,
        }),
      );
    });

    Component.displayName = displayName;

    return Component;
  };

  const createConsumerComponent = <TElement extends ElementType>(
    element: TElement,
    slot: TSlot,
    displayName = `SlotRecipeConsumer(${getComponentName(element)})`,
  ) => {
    const Component = forwardRef<
      ComponentRef<TElement>,
      ComponentProps<TElement>
    >((props, ref) => {
      const styles = useContext(StylesContext);
      const className = cx(styles[slot], props.className);

      return createElement(element, {
        ...props,
        className,
        ref,
      });
    });

    Component.displayName = displayName;

    return Component;
  };

  return {
    createConsumerComponent,
    createProviderComponent,
  };
};
