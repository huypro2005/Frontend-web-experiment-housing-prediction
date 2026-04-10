export const REAL_ESTATE_TYPES = [
  { code: 0, label: 'Căn hộ chung cư' },
  { code: 2, label: 'Nhà riêng' },
  { code: 3, label: 'Nhà biệt thự, liền kề' },
  { code: 4, label: 'Nhà mặt phố' },
  { code: 7, label: 'Bán đất' },
]

export const DISTRICTS = [
  { code: 0,  label: 'Bình Chánh' },
  { code: 1,  label: 'Bình Tân' },
  { code: 2,  label: 'Bình Thạnh' },
  { code: 3,  label: 'Cần Giờ' },
  { code: 4,  label: 'Củ Chi' },
  { code: 5,  label: 'Gò Vấp' },
  { code: 6,  label: 'Hóc Môn' },
  { code: 7,  label: 'Nhà Bè' },
  { code: 8,  label: 'Phú Nhuận' },
  { code: 9,  label: 'Quận 1' },
  { code: 10, label: 'Quận 10' },
  { code: 11, label: 'Quận 11' },
  { code: 12, label: 'Quận 12' },
  { code: 13, label: 'Quận 2' },
  { code: 14, label: 'Quận 3' },
  { code: 15, label: 'Quận 4' },
  { code: 16, label: 'Quận 5' },
  { code: 17, label: 'Quận 6' },
  { code: 18, label: 'Quận 7' },
  { code: 19, label: 'Quận 8' },
  { code: 20, label: 'Quận 9' },
  { code: 21, label: 'Thủ Đức' },
  { code: 22, label: 'Tân Bình' },
  { code: 23, label: 'Tân Phú' },
]

// Fields ẩn theo loại BĐS
export const HIDDEN_FIELDS: Record<number, string[]> = {
  0: ['mat_tien', 'so_tang'],   // Căn hộ: ẩn mặt tiền, số tầng
  7: ['phong_ngu', 'so_tang'],  // Bán đất: ẩn phòng ngủ, số tầng
}

export const PROPERTY_TYPE_COLORS: Record<string, string> = {
  'căn hộ chung cư': '#3b82f6',
  'nhà riêng':       '#10b981',
  'nhà biệt thự, liền kề': '#f59e0b',
  'nhà mặt phố':     '#ef4444',
  'bán đất':         '#8b5cf6',
}
