import { useReducer, useCallback } from "react";

type FormState<T> = {
  data: T;
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
};

type FormAction<T> =
  | { type: "SET_FIELD"; field: keyof T; value: T[keyof T] }
  | { type: "SET_ERRORS"; errors: Partial<Record<keyof T, string>> }
  | { type: "CLEAR_ERROR"; field: keyof T }
  | { type: "SET_SUBMITTING"; isSubmitting: boolean }
  | { type: "RESET"; initialData: T };

function formReducer<T>(state: FormState<T>, action: FormAction<T>): FormState<T> {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        data: { ...state.data, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: "" },
      };
    case "SET_ERRORS":
      return { ...state, errors: action.errors };
    case "CLEAR_ERROR":
      return {
        ...state,
        errors: { ...state.errors, [action.field]: "" },
      };
    case "SET_SUBMITTING":
      return { ...state, isSubmitting: action.isSubmitting };
    case "RESET":
      return {
        data: action.initialData,
        errors: {},
        isSubmitting: false,
      };
    default:
      return state;
  }
}

export function useFormReducer<T>(initialData: T) {
  const [state, dispatch] = useReducer(formReducer<T>, {
    data: initialData,
    errors: {},
    isSubmitting: false,
  });

  const setField = useCallback((field: keyof T, value: T[keyof T]) => {
    dispatch({ type: "SET_FIELD", field, value });
  }, []);

  const setErrors = useCallback((errors: Partial<Record<keyof T, string>>) => {
    dispatch({ type: "SET_ERRORS", errors });
  }, []);

  const clearError = useCallback((field: keyof T) => {
    dispatch({ type: "CLEAR_ERROR", field });
  }, []);

  const setSubmitting = useCallback((isSubmitting: boolean) => {
    dispatch({ type: "SET_SUBMITTING", isSubmitting });
  }, []);

  const reset = useCallback((newInitialData?: T) => {
    dispatch({ type: "RESET", initialData: newInitialData || initialData });
  }, [initialData]);

  return {
    ...state,
    setField,
    setErrors,
    clearError,
    setSubmitting,
    reset,
  };
}
