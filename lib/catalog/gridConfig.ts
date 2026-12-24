export type GridRichComponentType = "promotional-banner";

export interface GridInsertion {
  component: GridRichComponentType;
  afterRow: number;
}

export const gridLayoutConfig = {
  pageSize: 8,
  insertions: [
    {
      component: "promotional-banner",
      afterRow: 3,
    },
  ] satisfies GridInsertion[],
} as const;
