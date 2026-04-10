interface Props {
  pricePerM2: number
  totalPrice: number
  onNewPrediction: () => void
}

export default function PredictionCard({ pricePerM2, totalPrice, onNewPrediction }: Props) {
  const totalFormatted =
    totalPrice >= 1000
      ? `~${(totalPrice / 1000).toFixed(2)} tỷ VND`
      : `~${totalPrice.toFixed(1)} triệu VND`

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 max-w-sm">
      <div className="flex items-center gap-2 mb-3">
        <span>🏠</span>
        <span className="font-semibold text-blue-800">Kết quả dự đoán</span>
      </div>
      <div className="border-t border-blue-200 pt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Giá/m²:</span>
          <span className="font-semibold text-blue-700">{pricePerM2.toFixed(1)} triệu VND/m²</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tổng giá:</span>
          <span className="font-semibold text-blue-700">{totalFormatted}</span>
        </div>
      </div>
      <div className="border-t border-blue-200 mt-3 pt-3">
        <button
          onClick={onNewPrediction}
          className="text-xs btn-secondary w-full"
        >
          Dự đoán mới
        </button>
      </div>
    </div>
  )
}
