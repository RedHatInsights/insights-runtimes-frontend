import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import InventorySystemPropertiesCard from './InventorySystemPropertiesCard';

describe('Inventory System Properties Card', () => {
  it('should display title and passed content', () => {
    render(
      <InventorySystemPropertiesCard
        title="Test Title"
        content={<p>Test Content</p>}
      />,
    );
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});
