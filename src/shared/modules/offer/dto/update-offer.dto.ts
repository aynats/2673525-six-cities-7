import { ArrayMaxSize, ArrayMinSize, ArrayUnique, IsArray, IsBoolean, IsEnum, IsInt, IsString, IsUrl, Max, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';
import { City, HousingType, Goods, HousingTypeEnum, CityEnum, GoodsEnum, } from '../../../types/index.js';
import { Type } from 'class-transformer';
import { LocationDto } from '../../location/index.js';

export class UpdateOfferDto {

  @IsString()
  @MinLength(10)
  @MaxLength(100)
  public title!: string;

  @IsString()
  @MinLength(20)
  @MaxLength(1024)
  public description!: string;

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

  @ValidateNested()
  @Type(() => LocationDto)
  public location!: LocationDto;
}
