import { ArrayMaxSize, ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsDateString, IsEnum, IsInt, IsMongoId, IsString, IsUrl, Max, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';
import { City, HousingType, Goods, HousingTypeEnum, GoodsEnum, CityEnum } from '../../../types/index.js';
import { CreateOfferValidationMessage } from './create-offer.messages.js';
import { Type } from 'class-transformer';
import { LocationDto } from '../../location/index.js';

export class CreateOfferDto {
  @IsString()
  @MinLength(10, { message: CreateOfferValidationMessage.title.minLength })
  @MaxLength(100, { message: CreateOfferValidationMessage.title.maxLength })
  public title!: string;

  @IsString()
  @MinLength(20, { message: CreateOfferValidationMessage.description.minLength })
  @MaxLength(1024, { message: CreateOfferValidationMessage.description.maxLength })
  public description!: string;

  @IsDateString()
  public date?: string;

  @IsEnum(CityEnum)
  public city!: City;

  @IsUrl()
  public previewUrl!: string;

  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  @IsUrl({}, { each: true })
  public imagesUrl!: string[];

  @IsBoolean()
  public isPremium!: boolean;

  @IsEnum(HousingTypeEnum)
  public housingType!: HousingType;

  @IsInt()
  @Min(1)
  @Max(8)
  public roomCount!: number;

  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults!: number;

  @IsInt()
  @Min(100)
  @Max(100000)
  public price!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsEnum(GoodsEnum, { each: true })
  public goods!: Goods[];

  @IsMongoId()
  public author!: string;

  @ValidateNested()
  @Type(() => LocationDto)
  public location!: LocationDto;
}
