import { useLanguage } from '../context/LanguageContext';
import type { PickerOption } from '../components/PickerSheet';
import {
  CAR_MAKES_SORTED, POPULAR_MAKE_NAMES, CAR_MODELS_BY_MAKE,
  MOTORCYCLE_MAKES_SORTED, POPULAR_MOTORCYCLE_MAKES, MOTORCYCLE_MODELS_BY_MAKE,
  TRUCK_MAKES_SORTED, POPULAR_TRUCK_MAKES, TRUCK_MODELS_BY_MAKE,
} from '../constants/car-data';
import { VehicleType, FuelType, TransmissionType, CarCondition, DrivetrainType } from '../constants/enums';
import { COLOR_KEYS, DOOR_VALUES, ENGINE_SIZES_CC, SEAT_VALUES, YEAR_VALUES } from '../constants/listing-options';
import { formatEngineSize, translateEnum } from '../utils/formatters';
import { getLocationName } from '../constants/locations';
import { useLocationOptions } from './useLocationName';

export type ListingPickerField =
  | 'make' | 'model' | 'year' | 'condition' | 'vehicleType' | 'fuelType' | 'transmission' | 'drivetrain'
  | 'engineSize' | 'color' | 'interiorColor' | 'doors' | 'seats' | 'location';

type ListingChoices = Record<ListingPickerField, string>;

/** The choices behind every picker on the "post a car" and "edit listing" forms. */
export function useListingOptions(form: ListingChoices) {
  const { t, language } = useLanguage();
  const locations = useLocationOptions();

  const isMotorcycle = form.vehicleType === VehicleType.MOTORCYCLE;
  const isTruck = form.vehicleType === VehicleType.TRUCK;

  const plain = (values: readonly string[]): PickerOption[] => values.map((v) => ({ label: v, value: v }));

  const labelFor = (field: ListingPickerField, value: string): string => {
    switch (field) {
      case 'vehicleType': return translateEnum('vehicleTypes', value, t.enums);
      case 'condition': return translateEnum('conditions', value, t.enums);
      case 'fuelType': return translateEnum('fuelTypes', value, t.enums);
      case 'transmission': return translateEnum('transmissions', value, t.enums);
      case 'drivetrain': return translateEnum('drivetrains', value, t.enums);
      case 'color':
      case 'interiorColor': return translateEnum('colors', value, t.enums);
      case 'engineSize': return formatEngineSize(Number(value), t.formatters.litre);
      case 'seats': return value === '9' ? '9+' : value;
      case 'location': return getLocationName(value, language);
      default: return value;
    }
  };

  const valuesFor = (field: ListingPickerField): readonly string[] => {
    switch (field) {
      case 'make': return isMotorcycle ? MOTORCYCLE_MAKES_SORTED : isTruck ? TRUCK_MAKES_SORTED : CAR_MAKES_SORTED;
      case 'model': {
        const models = isMotorcycle ? MOTORCYCLE_MODELS_BY_MAKE : isTruck ? TRUCK_MODELS_BY_MAKE : CAR_MODELS_BY_MAKE;
        return models[form.make] ?? [];
      }
      case 'year': return YEAR_VALUES.map(String);
      case 'vehicleType': return Object.values(VehicleType);
      case 'condition': return Object.values(CarCondition);
      case 'fuelType': return Object.values(FuelType);
      // CVT and 4-Wheel Drive aren't offered any more (same as the website's form):
      // AWD covers 4x4. Listings that already use them keep their value, see below.
      case 'transmission': return Object.values(TransmissionType).filter((v) => v !== TransmissionType.CVT);
      case 'drivetrain': return Object.values(DrivetrainType).filter((v) => v !== DrivetrainType.FOUR_WD);
      case 'engineSize': return ENGINE_SIZES_CC.map(String);
      case 'color':
      case 'interiorColor': return COLOR_KEYS;
      case 'doors': return DOOR_VALUES;
      case 'seats': return SEAT_VALUES;
      default: return [];
    }
  };

  const getOptions = (field: ListingPickerField): PickerOption[] => {
    const options = field === 'location'
      ? locations
      : field === 'make' || field === 'model'
        ? plain(valuesFor(field))
        : valuesFor(field).map((v) => ({ label: labelFor(field, v), value: v }));
    // A listing made elsewhere can hold a value we don't offer; keep it selectable.
    const current = form[field];
    if (current && !options.some((o) => o.value === current)) {
      return [...options, { label: labelFor(field, current), value: current }];
    }
    return options;
  };

  /** How many makes at the top of the list are the popular ones. */
  const popularMakeCount = isMotorcycle
    ? POPULAR_MOTORCYCLE_MAKES.length
    : isTruck ? POPULAR_TRUCK_MAKES.length : POPULAR_MAKE_NAMES.length;

  const titles: Record<ListingPickerField, string> = {
    make: t.post.make, model: t.post.model, year: t.post.year, condition: t.post.condition,
    vehicleType: t.post.vehicleType, fuelType: t.post.fuelType, transmission: t.post.transmission,
    drivetrain: t.post.drivetrain, engineSize: t.post.engineSize, color: t.post.color,
    interiorColor: t.post.interiorColor, doors: t.post.doors, seats: t.post.seats, location: t.post.city,
  };

  return { getOptions, labelFor, popularMakeCount, titles };
}
