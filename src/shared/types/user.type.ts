export const UserTypeEnum = {
  pro: 'pro',
  regular: 'regular',
} as const;
export type UserType = (typeof UserTypeEnum)[keyof typeof UserTypeEnum];

export type User = {
  name: string;
  email: string;
  avatarUrl?: string;
  type: UserType;
}
