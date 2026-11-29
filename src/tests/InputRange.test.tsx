import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { InputRange } from '../components/ui/Range/InputRange';

const renderRange = () => {
  const onChange = vi.fn();
  render(
    <InputRange
      name="Напор"
      unit="м"
      min={0}
      max={200}
      value={{ min: 50, max: 100 }}
      onChange={onChange}
    />
  );
  return onChange;
};

const move = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe('InputRange', () => {
  it('левый ползунок не заезжает за правый', () => {
    const onChange = renderRange();

    move('Напор: от', '150');

    expect(onChange).toHaveBeenCalledWith({ min: 100, max: 100 });
  });

  it('правый ползунок не заезжает за левый', () => {
    const onChange = renderRange();

    move('Напор: до', '20');

    expect(onChange).toHaveBeenCalledWith({ min: 50, max: 50 });
  });
});
