// src/components/VirtualizedGrid.js
import React, { useCallback } from 'react';
import { FixedSizeGrid } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { Box } from '@mui/material';

const VirtualizedGrid = ({
  items,
  renderItem,
  itemWidth = 350,
  itemHeight = 400,
  gap = 16
}) => {
  const GridCell = useCallback(({ columnIndex, rowIndex, style }) => {
    const getItemAtIndex = (columnCount) => {
      const index = rowIndex * columnCount + columnIndex;
      return index < items.length ? items[index] : null;
    };

    return (
      <Box
        style={{
          ...style,
          padding: gap / 2
        }}
      >
        {({ width }) => {
          const columnCount = Math.floor((width + gap) / (itemWidth + gap));
          const item = getItemAtIndex(columnCount);
          return item ? renderItem(item) : null;
        }}
      </Box>
    );
  }, [items, renderItem, gap]);

  return (
    <AutoSizer>
      {({ width, height }) => {
        const columnCount = Math.floor((width + gap) / (itemWidth + gap));
        const rowCount = Math.ceil(items.length / columnCount);

        return (
          <FixedSizeGrid
            columnCount={columnCount}
            columnWidth={itemWidth + gap}
            height={height}
            rowCount={rowCount}
            rowHeight={itemHeight + gap}
            width={width}
          >
            {GridCell}
          </FixedSizeGrid>
        );
      }}
    </AutoSizer>
  );
};

export default VirtualizedGrid;
