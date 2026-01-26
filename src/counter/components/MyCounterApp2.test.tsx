import { describe, expect, test, vi } from "vitest";
import { MyCounterApp } from "./MyCounterApp";
import { fireEvent, render, screen } from "@testing-library/react";

const mockHandleIncrement = vi.fn()
const mockHandleDecrement = vi.fn()
const mockHandleReset = vi.fn()

vi.mock('../hooks/useCounter', () => ({
    useCounter: () => ({
        counter: 40,
        handleIncrement: mockHandleIncrement,
        handleDecrement: mockHandleDecrement,
        handleReset: mockHandleReset
    })
}))

describe('MyCounterApp', () => {

    test('Should render the componet', () => {
        render(<MyCounterApp />)

        screen.debug();

        expect(screen.getByRole('heading', { level: 1 }).innerHTML)
            .toContain('Counter: 40')

        expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
        expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
    })

    test('Should call handleAdd if button is clicked', () => {
        render(<MyCounterApp />)

        const button = screen.getByRole('button', { name: '+1' })

        fireEvent.click(button)

        expect(mockHandleIncrement).toHaveBeenCalled()
    })
})
