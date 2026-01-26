import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";

describe('useCounter', () => {

    //para hacer test unitario de un hook solo pueden
    //ser llamados dentro de otro hook
    test('should initialize with default value of 10', () => {
        const { result } = renderHook(() => useCounter());

        expect(result.current.counter).toBe(5);
    })

    test('Should initialize with default value 20', () => {
        const { result } = renderHook(() => useCounter(20));

        expect(result.current.counter).toBe(20);
    })

    test('Should increment counter', () => {
        const { result } = renderHook(() => useCounter());
        //act es para simular acciones del usuario
        //
        act(() => {
            result.current.handleIncrement();
        })

        expect(result.current.counter).toBe(6);
    })

    test('should subtract counter', () => {
        const { result } = renderHook(() => useCounter())

        act(() => {
            result.current.handleDecrement()
        })

        expect(result.current.counter).toBe(4);
    })

    test('should reset counter', () => {
        const { result } = renderHook(() => useCounter())

        // primero lo incremento y despues receteo el valor
        act(() => {
            result.current.handleIncrement();
        })

        expect(result.current.counter).toBe(6);

        act(() => {
            result.current.handleReset()
        })

        expect(result.current.counter).toBe(5);
    })
})