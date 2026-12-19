/** Head and body arrangements. All share the same face and hair. */
export type NilaPose = 'portrait' | 'sideGlance' | 'lookingUp' | 'shy'

export type NilaExpression = 'smile' | 'softSmile' | 'laugh' | 'dreamy' | 'wonder'

export type NilaOutfit = 'lavenderKurti' | 'blushTop' | 'midnightDress' | 'kasavu'

export interface NilaAccessories {
  /** Small gold jhumka on the visible ear. */
  earrings?: boolean
  /** A string of jasmine (mulla) behind her right side. */
  jasmine?: boolean
}

/** Everything a chapter needs to say about how Nila appears in it. */
export interface NilaPreset {
  pose: NilaPose
  expression: NilaExpression
  outfit: NilaOutfit
  accessories?: NilaAccessories
}

export type EyeShape = 'open' | 'happy' | 'closed'
export type MouthShape = 'smile' | 'softSmile' | 'laugh' | 'parted'
