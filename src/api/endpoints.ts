import api from './client'

export interface PredictRequest {
  'loại nhà đất': number
  'địa chỉ': number
  'diện tích': number
  'tọa độ x': number
  'tọa độ y': number
  'mặt tiền'?: number | null
  'phòng ngủ'?: number | null
  'số tầng'?: number | null
}

export interface PredictResponse {
  predicted_price_per_m2: number | null
  predicted_total_price: number | null
}

export interface RetrainStatus {
  status: 'idle' | 'running'
  last_run: {
    id: number
    triggered_at: string
    status: 'running' | 'success' | 'failed' | 'skipped'
    new_rows: number
    model_replaced: boolean | null
  } | null
}

export interface RetrainHistoryItem {
  id: number
  triggered_at: string
  status: 'running' | 'success' | 'failed' | 'skipped'
  new_rows: number | null
  total_rows: number | null
  duration_sec: number | null
  model_replaced: boolean | null
  metrics: {
    rmse: number
    mae: number
    r2: number
    prev_rmse: number | null
    prev_mae: number | null
    prev_r2: number | null
  } | null
}

export interface RetrainHistory {
  total: number
  page: number
  size: number
  items: RetrainHistoryItem[]
}

export interface MetricsTrend {
  runs: Array<{
    run_id: number
    date: string
    rmse: number
    mae: number
    r2: number
  }>
}

export interface PriceDistribution {
  run_id: number
  bins: Array<{
    label: string
    min: number
    max: number
    count: number
  }>
}

export interface DistrictPropertyType {
  run_id: number
  data: Array<{
    district: string
    property_type: string
    median_price: number
    sample_count: number
  }>
}

export interface ScatterVersion {
  run_id: number
  updated_at: string
}

export interface FeatureImportance {
  run_id: number
  features: Array<{
    name: string
    importance: number
  }>
}

export interface ChatResponse {
  session_id: string
  reply: string
  is_prediction: boolean
  prediction: {
    price_per_m2: number
    total_price: number
  } | null
  state_complete: boolean
}

export const endpoints = {
  predict: (data: PredictRequest) =>
    api.post<PredictResponse>('/predict', data),

  retrain: {
    trigger: () => api.post<{ message: string }>('/retrain/trigger'),
    status: () => api.get<RetrainStatus>('/retrain/status'),
    history: (page: number, size = 10) =>
      api.get<RetrainHistory>(`/retrain/history?page=${page}&size=${size}`),
    metricsTrend: () => api.get<MetricsTrend>('/retrain/metrics/trend'),
  },

  eda: {
    priceDistribution: () =>
      api.get<PriceDistribution>('/eda/price-distribution'),
    districtPropertyType: () =>
      api.get<DistrictPropertyType>('/eda/district-property-type'),
    scatterVersion: () => api.get<ScatterVersion>('/eda/scatter/version'),
    scatterFile: () =>
      api.get<string>('/eda/scatter/file', { responseType: 'text' }),
  },

  featureImportance: () => api.get<FeatureImportance>('/feature-importance'),

  chat: (sessionId: string | null, message: string) =>
    api.post<ChatResponse>('/chat', { session_id: sessionId, message }),
}
