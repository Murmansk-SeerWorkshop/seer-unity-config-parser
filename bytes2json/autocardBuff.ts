import {
  createSimpleListParser,
  text,
  int,
  type FieldSchema,
} from '../utils/ConfigParserTemplate'

export interface IAutocardBuffInfo {
  effectIcon: string
  buffObject: string
  buffParam: string
  buffDes: string
  id: number
  IsDeathEffect: number
  IsPlaceEffect: number
  IsBfBattleEffect: number
  IsColdWaveEffect: number
  IsGrowthEffect: number
  IsManifestEffect?: number
  IsSelect?: number
}

export interface AutocardBuffConfig {
  data?: IAutocardBuffInfo[]
}

const autocardBuffInfoSchema: FieldSchema = [
  ['IsBfBattleEffect', int()],
  ['IsColdWaveEffect', int()],
  ['IsDeathEffect', int()],
  ['IsGrowthEffect', int()],
  ['IsManifestEffect', int()],
  ['IsPlaceEffect', int()],
  ['IsSelect', int()],
  ['buffDes', text()],
  ['buffObject', text()],
  ['buffParam', text()],
  ['effectIcon', text()],
  ['id', int()],
]

const currentParser = createSimpleListParser<
  IAutocardBuffInfo,
  AutocardBuffConfig
>({
  name: 'autocardBuff',
  outputPath: './json/autocardBuff.json',
  dataKey: 'data',
  itemSchema: autocardBuffInfoSchema,
  requireCompleteInput: true,
})

const historicalParser = createSimpleListParser<IAutocardBuffInfo, AutocardBuffConfig>({
  name: 'autocardBuff', outputPath: './json/autocardBuff.json', dataKey: 'data',
  itemSchema: autocardBuffInfoSchema.filter(([name]) => !['IsManifestEffect', 'IsSelect'].includes(name)),
  requireCompleteInput: true,
})

export function parseAutocardBuffConfig(filePath: string, layout: 'current' | '20261106181039' = 'current'): AutocardBuffConfig {
  if (layout !== 'current' && layout !== '20261106181039') throw new Error('Unsupported autocardBuff layout')
  return (layout === '20261106181039' ? historicalParser : currentParser)(filePath)
}
