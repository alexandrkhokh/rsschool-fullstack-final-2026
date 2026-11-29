export interface Range {
  min: number
  max: number
}

type PumpsProperties = 'pump_flow' | 'pump_head' | 'pump_power';
export type Ranges = Record<PumpsProperties, Range>
