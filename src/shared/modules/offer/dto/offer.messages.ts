export const OfferValidationMessage = {
  title: {
    invalidFormat: 'title must be a string',
    length: 'title length must be from 10 to 100 characters',
  },
  description: {
    invalidFormat: 'description must be a string',
    length: 'description length must be from 20 to 1024 characters',
  },
  city: {
    invalid: 'city must be one of the supported cities',
  },
  previewUrl: {
    invalidFormat: 'previewUrl must be a valid URL',
  },
  imagesUrl: {
    invalidFormat: 'imagesUrl must be an array of valid URLs',
    count: 'imagesUrl must contain exactly 6 URLs',
  },
  isPremium: {
    invalidFormat: 'isPremium must be a boolean',
  },
  housingType: {
    invalid: 'housingType must be one of the supported housing types',
  },
  roomCount: {
    invalidFormat: 'roomCount must be an integer',
    range: 'roomCount must be from 1 to 8',
  },
  maxAdults: {
    invalidFormat: 'maxAdults must be an integer',
    range: 'maxAdults must be from 1 to 10',
  },
  price: {
    invalidFormat: 'price must be an integer',
    range: 'price must be from 100 to 100000',
  },
  goods: {
    invalidFormat: 'goods must be an array of supported goods',
    count: 'goods must contain at least 1 item',
    unique: 'goods must contain unique values',
  },
  author: {
    invalidId: 'author must be a valid identifier',
  },
  location: {
    invalid: 'location must contain valid coordinates',
  },
} as const;
