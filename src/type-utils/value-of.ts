export type ValueOf<Type, Key extends keyof Type = keyof Type> = Type[Key];
