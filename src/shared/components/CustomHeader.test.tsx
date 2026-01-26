import { screen, render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import CustomHeader from "./CustomHeader";

describe('CustomHeader', () => {

    const title = 'Test Title';

    test('Should render correctly', () => {

        render(<CustomHeader title={title} />);
        screen.debug();

        expect(screen.getByText(title)).toBeDefined()
    })

    test('Should render correctly with description', () => {
        const description = 'Test Description';
        render(<CustomHeader title={title} description={description} />);
        screen.debug();

        expect(screen.getByText(title)).toBeDefined()
        expect(screen.getByText(description)).toBeDefined()
        expect(screen.getByRole('paragraph')).toBeDefined()
        expect(screen.getByRole('paragraph').innerHTML).toBe(description)
    })

    test('Should not render description when not provided', () => {
        const { container } = render(<CustomHeader title={title} />);
        screen.debug();

        expect(container.querySelector('p')).toBeNull()
    })
})
