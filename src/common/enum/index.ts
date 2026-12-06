export enum LearningStatus {
  new = 'new',
  learning = 'learning',
  mastered = 'mastered'
}

export enum CefrLevel {
  a1 = 'a1',
  a2 = 'a2',
  b1 = 'b1',
  b2 = 'b2',
  c1 = 'c1',
  c2 = 'c2'
}

export enum ThesaurusRelationType {
  synonym = 'synonym',
  antonym = 'antonym',
  hypernym = 'hypernym',
  hyponym = 'hyponym',
  partMeronym = 'partMeronym',
  memberMeronym = 'memberMeronym',
  substanceMeronym = 'substanceMeronym',
  partHolonym = 'partHolonym',
  memberHolonym = 'memberHolonym',
  substanceHolonym = 'substanceHolonym',
  troponym = 'troponym',
  causeOf = 'causeOf',
  entails = 'entails',
  seeAlso = 'seeAlso'
}

export enum Gender {
  male = 'male',
  female = 'female'
}

export enum Roles {
  SUPERADMIN = 'SUPERADMIN',
  USER = 'USER',
}

export enum Resources {
  USER = 'USER',
  ROLE = 'ROLE',
  PERMISSION = 'PERMISSION',
  DICTIONARY = 'DICTIONARY',
  WORD = 'WORD',
  MEANING = 'MEANING',
  EXAMPLE = 'EXAMPLE',
  LANGUAGE = 'LANGUAGE',
  PART_OF_SPEECH = 'PART_OF_SPEECH',
  PROPERTY_CATEGORY = 'PROPERTY_CATEGORY',
  PROPERTY = 'PROPERTY',
  PRONUNCIATION_CATEGORY = 'PRONUNCIATION_CATEGORY',
  PRONUNCIATION = 'PRONUNCIATION',
}

export enum Actions {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}