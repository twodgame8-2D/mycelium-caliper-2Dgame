(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants & Tuning
  // ---------------------------------------------------------------------------
  const WIDTH_SPECS = [
    { idx: 0, mm: 12, label: '12mm', color: '#f2c567', dark: '#7c5c1e', px: 38, shape: 'needle' },
    { idx: 1, mm: 18, label: '18mm', color: '#6fd4ae', dark: '#21614b', px: 54, shape: 'collar' },
    { idx: 2, mm: 24, label: '24mm', color: '#eb955d', dark: '#7a3d18', px: 70, shape: 'core' },
    { idx: 3, mm: 30, label: '30mm', color: '#8cc4eb', dark: '#275273', px: 86, shape: 'spool' },
    { idx: 4, mm: 36, label: '36mm', color: '#cf95e8', dark: '#592e6b', px: 102, shape: 'crown' },
  ];

  const LEVELS = [
    {
      id: 0,
      badge: 'STAGE 1 / 5',
      name: 'Tutorial Grove',
      cols: 4,
      rows: 3,
      quota: 5,
      budget: 22,
      integrity: 3,
      maxParts: 2,
      bins: [0, 1, 2, 3],
      startCol: 1,
      startRow: 1,
      startWidth: 1,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 2,
      hasGuideBeam: true,
      initialSpores: [
        {
          id: 'w_spore',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 0,
          interval: 3.3,
          telegraph: 1.25,
          activeFromStart: false,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [1, 2, 0, 3, 1, 2, 0, 3],
    },
    {
      id: 1,
      badge: 'STAGE 2 / 5',
      name: 'Biolume Hollow',
      cols: 4,
      rows: 3,
      quota: 6,
      budget: 20,
      integrity: 3,
      maxParts: 2,
      bins: [2, 0, 3, 1],
      startCol: 1,
      startRow: 2,
      startWidth: 0,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'hollow_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.6,
          telegraph: 1.1,
          activeFromStart: true,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [2, 0, 3, 1, 3, 2, 1, 0],
    },
  ];

  // Logical scene coordinate system (responsive aspect fit inside full-bleed canvas)
  const SCENE_W = 1280;
  const SCENE_H = 720;

})();
