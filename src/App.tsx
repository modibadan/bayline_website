import { useEffect, useState } from 'react';
import { BusinessStudentSection } from './components/BusinessStudentSection';
import { DriveWithBayLine } from './components/DriveWithBayLine';
import { FaqAndFooter } from './components/FaqAndFooter';
import { SnowfallOverlay } from './components/FestiveDecor';
import { HeroEstimator } from './components/HeroEstimator';
import { HowItWorks } from './components/HowItWorks';
import { LegalModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { OurFleetAndApp } from './components/OurFleetAndApp';
import { PwaInstallGuide } from './components/PwaInstallGuide';
import { SafetySection } from './components/SafetySection';
import { TurfloopShowcase } from './components/TurfloopShowcase';
import { CITIES, type CityId, type RideTypeId } from './data/baylineData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [activeCity, setActiveCity] = useState<CityId>('polokwane');
  const [pickup, setPickup] = useState('Polokwane CBD');
  const [dropoff, setDropoff] = useState('Mall of the North');
  const [rideType, setRideType] = useState<RideTypeId>('hatchback');
  const [legalDoc, setLegalDoc] = useState<'terms' | 'privacy' | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('bayline-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [isDark]);

  const handleCityChange = (cityId: CityId) => {
    setActiveCity(cityId);
    const config = CITIES.find((c) => c.id === cityId);
    if (config) {
      setPickup(config.defaultPickup);
      setDropoff(config.defaultDropoff);
    }
  };

  const handleSelectRideFromFleet = (id: RideTypeId) => {
    setRideType(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadRouteInEstimator = (params: {
    city: CityId;
    pickup: string;
    dropoff: string;
    rideType: RideTypeId;
  }) => {
    setActiveCity(params.city);
    setPickup(params.pickup);
    setDropoff(params.dropoff);
    setRideType(params.rideType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCityLabel = CITIES.find((c) => c.id === activeCity)?.name ?? 'Polokwane';

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-[#111827] dark:text-gray-100 transition-colors">
      <SnowfallOverlay />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <HeroEstimator
          activeCity={activeCity}
          pickup={pickup}
          dropoff={dropoff}
          rideType={rideType}
          onCityChange={handleCityChange}
          onPickupChange={setPickup}
          onDropoffChange={setDropoff}
          onRideTypeChange={setRideType}
        />

        <TurfloopShowcase />

        <HowItWorks cityLabel={activeCityLabel} pickup={pickup} dropoff={dropoff} />

        <OurFleetAndApp
          selectedRideId={rideType}
          onSelectRide={handleSelectRideFromFleet}
        />

        <BusinessStudentSection onLoadRouteInEstimator={handleLoadRouteInEstimator} />

        <SafetySection />

        <DriveWithBayLine />

        <PwaInstallGuide />
      </main>

      <FaqAndFooter onOpenLegal={(doc) => setLegalDoc(doc)} />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
