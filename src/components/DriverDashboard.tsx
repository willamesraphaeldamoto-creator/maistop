import { cn } from '../lib/utils';
import { Map } from '../components/Map';

export interface DriverDashboardProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'motorista';
  };
}

export const DriverDashboard: React.FC<DriverDashboardProps> = ({ user }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [currentRide, setCurrentRide] = useState<RideRequest | null>(null);

  const acceptRide = (ride: RideRequest) => {
    setCurrentRide(ride);
    alert('Corrida aceita!');
  };

  return (
    <section className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-dark mb-2">Motorista, {user.name}!</h1>
          <p className="text-lg text-gray-500">
            Aceite corridas e ganhe dinheiro.
          </p>
        </div>

        {/* Online Toggle */}
        <div className="mb-6 rounded-lg border border-gray-200 p-4 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-dark">Status</h2>
              <p className="text-sm text-gray-500">
                {isOnline ? 'Você está online e recebendo corridas' : 'Você está offline'}
              </p>
            </div>
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={cn(
                'px-6 py-2 rounded-lg font-medium transition-colors',
                isOnline 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-green-500 text-white hover:bg-green-600'
              )}
            >
              {isOnline ? 'Desligar' : 'Ligar'}
            </button>
          </div>
        </div>

        {/* Map */}
        <div className="mb-6 rounded-lg border border-gray-200 overflow-hidden">
          <Map
            center={[-23.5505, -46.6333]}
            zoom={12}
            markers={[]}
          />
        </div>

        {/* Current Ride */}
        {currentRide && (
          <div className="rounded-lg border border-gray-200 p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold text-dark mb-4">Corrida Atual</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-dark">Coleta</p>
                  <p className="text-sm text-gray-500">Av. Principal, 123</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-dark">Destino</p>
                  <p className="text-sm text-gray-500">Rua Secundária, 456</p>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">Distância: 5.2 km</span>
                <span className="text-lg font-bold text-primary">R$ 18.50</span>
              </div>
            </div>
          </div>
        )}

        {/* Ride Requests */}
        {!currentRide && isOnline && (
          <div className="rounded-lg border border-gray-200 p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold text-dark mb-4">Solicitações de Corrida</h2>
            <div className="space-y-3">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-dark">Corrida #12345</p>
                    <p className="text-sm text-gray-500">Distância: 3.5 km</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">R$ 12.50</span>
                    <button
                      onClick={() => acceptRide({
                        id: '12345',
                        client_id: '1',
                        pickup_latitude: -23.5505,
                        pickup_longitude: -46.6333,
                        dropoff_latitude: -23.5605,
                        dropoff_longitude: -46.6433,
                        status: 'pending',
                        fare: 12.50,
                        distance_km: 3.5,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString(),
                      })}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm"
                    >
                      Aceitar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};