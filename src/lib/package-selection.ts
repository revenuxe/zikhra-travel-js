import { flightSchema, type CmsPackage } from './travel-cms-model';

export function matchingFlightOptions(pkg: CmsPackage, airline = 'all', date = '') {
  const parsed = flightSchema.safeParse(pkg.options);
  return parsed.success ? parsed.data.filter(option =>
    (airline === 'all' || option.airline === airline) && (!date || option.dates.includes(date))
  ).sort((a, b) => a.rate - b.rate) : [];
}

export function sortPackagesByPrice(packages: CmsPackage[], airline = 'all', date = '') {
  return packages.map(pkg => ({ pkg, price: matchingFlightOptions(pkg, airline, date)[0]?.rate }))
    .filter((item): item is { pkg: CmsPackage; price: number } => item.price !== undefined)
    .sort((a, b) => a.price - b.price || a.pkg.name.localeCompare(b.pkg.name))
    .map(item => item.pkg);
}
