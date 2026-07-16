import { Link } from 'react-router-dom';
import { Search, Shield, Truck, Phone } from 'lucide-react';
import { WHATSAPP_URL } from '@/shared/constants';
import specialtyAutomovilesImage from '@/assets/images/specialty-automoviles.png';
import specialtyCamionetasImage from '@/assets/images/specialty-camionetas.png';
import specialtyCamionesImage from '@/assets/images/specialty-camiones.png';
import specialtyMotocicletasImage from '@/assets/images/specialty-motocicletas.png';

const specialtyCards = [
  { name: 'Automóviles', query: 'automóviles', image: specialtyAutomovilesImage },
  { name: 'Camionetas', query: 'camionetas', image: specialtyCamionetasImage },
  { name: 'Camiones', query: 'camiones', image: specialtyCamionesImage },
  { name: 'Motocicletas', query: 'motocicletas', image: specialtyMotocicletasImage },
];

export function HomePage() {
  const contactMessage = encodeURIComponent('Hola, necesito ayuda para encontrar un radiador y solicitar una cotizacion.');
  const contactUrl = `${WHATSAPP_URL}?text=${contactMessage}`;

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="container-custom py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              Radiadores de
              <span className="block text-yellow-300">Alta Calidad</span>
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Especialistas en radiadores automotrices con más de 20 años de experiencia. 
              Calidad garantizada y atención personalizada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/productos"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Search className="w-5 h-5 mr-2" />
                Ver Catálogo
              </Link>
              <a
                href="tel:+51949211150"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition-colors"
              >
                <Phone className="w-5 h-5 mr-2" />
                Llamar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container-custom py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nos comprometemos con la calidad y satisfacción de nuestros clientes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
              Calidad Garantizada
            </h3>
            <p className="text-gray-600">
              Todos nuestros productos cuentan con garantía y están fabricados 
              con materiales de primera calidad.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
              Envío Rápido
            </h3>
            <p className="text-gray-600">
              Entregamos tus pedidos de forma rápida y segura a todo Lima y 
              provincias. Consulta tiempos de entrega.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">
              Asesoría Especializada
            </h3>
            <p className="text-gray-600">
              Nuestro equipo de expertos te ayuda a encontrar el radiador perfecto 
              para tu vehículo.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
              Nuestras Especialidades
            </h2>
            <p className="text-lg text-gray-600">
              Radiadores para todo tipo de vehículos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialtyCards.map((category) => (
              <div key={category.name} className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-lg transition-shadow">
                <div className="mx-auto mb-4 h-40 overflow-hidden rounded-lg bg-gradient-to-br from-slate-50 to-blue-50 p-2">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <Link
                  to={`/productos?categoria=${category.query}`}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Ver productos
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom py-16">
        <div className="bg-primary-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-heading font-bold mb-4">
            ¿Necesitas una cotización personalizada?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Contáctanos y nuestros expertos te ayudarán a encontrar 
            la solución perfecta para tu vehículo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/mis-cotizaciones"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Solicitar Cotización
            </Link>
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-700 transition-colors"
            >
              Contactar
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
