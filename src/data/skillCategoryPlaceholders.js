// Development-only category labels. These are not verified skills or claims.
export const skillCategoryPlaceholders = [
  { id: 'preview-electrical', name: 'Electrical engineering', icon: 'zap', position: { x: 145, y: 105 } },
  { id: 'preview-electronics', name: 'Electronics', icon: 'cpu', position: { x: 615, y: 105 } },
  { id: 'preview-power', name: 'Power systems', icon: 'activity', position: { x: 145, y: 335 } },
  { id: 'preview-control', name: 'Control & automation', icon: 'settings', position: { x: 615, y: 335 } },
].map((category) => ({ ...category, isPlaceholder: true, skills: [] }))
