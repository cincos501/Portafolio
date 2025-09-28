import { useState } from 'react';
import { Calendar, Clock, CheckCircle, ArrowLeft, ArrowRight, AlertCircle, UserCheck } from 'lucide-react';

// Se asume que Tailwind CSS está disponible para el estilizado.

const CliniBookAppointment = () => {
  // --- 1. ESTADO GLOBAL ---
	const [currentStep, setCurrentStep] = useState<number>(1);
	const [selectedDate, setSelectedDate] = useState<string | null>(null);
	const [selectedTime, setSelectedTime] = useState<string | null>(null);
	const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
	const [patientInfo, setPatientInfo] = useState<PatientInfo>({
		name: '',
		phone: '',
		email: '',
		reason: '',
		birthDate: '',
		gender: '',
		emergencyContact: ''
	});
	// El estado de citas se mantiene para simular la persistencia, aunque no se usa en la UI principal
	const [appointments, setAppointments] = useState<Appointment[]>([
		{
			id: 1,
			patientName: 'Ana García',
			doctorName: 'Dr. Carlos Mendoza',
			specialty: 'Cardiología',
			date: '2024-01-16',
			time: '10:00',
			status: 'confirmed',
			reason: 'Consulta de rutina'
		},
	]);
// Tipos para TypeScript
type Doctor = {
	id: number;
	name: string;
	specialty: string;
	rating: number;
	reviews: number;
	experience: string;
	image: string;
	price: number;
	availableTimes: string[];
};

type PatientInfo = {
	name: string;
	phone: string;
	email: string;
	reason: string;
	birthDate: string;
	gender: string;
	emergencyContact: string;
};

type Appointment = {
	id: number;
	patientName: string;
	doctorName: string;
	specialty: string;
	date: string;
	time: string;
	status: string;
	reason: string;
};

  // --- 2. DATOS MOCK ---
  const doctors = [
    {
      id: 1,
      name: 'Dr. Carlos Mendoza',
      specialty: 'Cardiología',
      rating: 4.9,
      reviews: 245,
      experience: '15 años',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
      price: 80,
      availableTimes: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
    },
    {
      id: 2,
      name: 'Dra. María Rodríguez',
      specialty: 'Dermatología',
      rating: 4.8,
      reviews: 189,
      experience: '12 años',
      image: 'https://images.unsplash.com/photo-1594824150847-d7b3b4b12a3a?w=400',
      price: 75,
      availableTimes: ['10:30', '11:30', '14:30', '15:30', '16:30']
    },
    {
      id: 3,
      name: 'Dr. Luis Fernández',
      specialty: 'Medicina General',
      rating: 4.7,
      reviews: 156,
      experience: '10 años',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400',
      price: 60,
      availableTimes: ['09:30', '10:30', '11:30', '13:00', '14:00', '15:00']
    },
    {
      id: 4,
      name: 'Dra. Ana Martínez',
      specialty: 'Pediatría',
      rating: 4.9,
      reviews: 298,
      experience: '18 años',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
      price: 70,
      availableTimes: ['08:00', '09:00', '10:00', '16:00', '17:00']
    }
  ];

  const specialties = [
    { name: 'Medicina General', icon: '🏥', color: 'bg-blue-100 text-blue-800' },
    { name: 'Cardiología', icon: '❤️', color: 'bg-red-100 text-red-800' },
    { name: 'Dermatología', icon: '🧴', color: 'bg-green-100 text-green-800' },
    { name: 'Pediatría', icon: '👶', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Ginecología', icon: '🌸', color: 'bg-pink-100 text-pink-800' },
    { name: 'Neurología', icon: '🧠', color: 'bg-purple-100 text-purple-800' }
  ];

  // --- 3. FUNCIONES DE UTILIDAD Y LÓGICA ---

	// Obtiene la fecha actual en formato YYYY-MM-DD
	const getCurrentDate = (): string => {
		const today = new Date();
		return today.toISOString().split('T')[0];
	};

	// Genera un array de objetos Date para los próximos días
	const getNextDays = (days: number = 30): Date[] => {
		const dates: Date[] = [];
		for (let i = 0; i < days; i++) {
			const date = new Date();
			date.setDate(date.getDate() + i);
			dates.push(date);
		}
		return dates;
	};

	// Formatea la fecha para mostrar el día de la semana y el mes (ej: jue, 26 sep)
	const formatDate = (date: Date): string => {
		return date.toLocaleDateString('es-ES', {
			weekday: 'short',
			day: '2-digit',
			month: 'short'
		});
	};

	// Formatea la fecha para el resumen (ej: jueves, 26 de septiembre de 2025)
	const formatFullDate = (dateString: string | null): string => {
		if (!dateString) return 'N/A';
		const [year, month, day] = dateString.split('-');
		const date = new Date(Number(year), Number(month) - 1, Number(day));
		return date.toLocaleDateString('es-ES', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	};

  // Lógica de validación para los botones Siguiente/Confirmar
  const isStep1Valid = selectedDoctor && selectedDate && selectedTime;
  const isStep2Valid = patientInfo.name && patientInfo.phone && patientInfo.email && patientInfo.reason;

  // Manejadores de navegación
  const handleNext = () => {
    if (currentStep === 1 && isStep1Valid) {
      setCurrentStep(2);
    } else if (currentStep === 2 && isStep2Valid) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

	const handleSubmitAppointment = () => {
		// Validar que selectedDoctor, selectedDate y selectedTime no sean null
		if (!selectedDoctor || !selectedDate || !selectedTime) {
			alert('Faltan datos para confirmar la cita.');
			return;
		}
		const newAppointment: Appointment = {
			id: appointments.length + 1,
			patientName: patientInfo.name,
			doctorName: selectedDoctor.name,
			specialty: selectedDoctor.specialty,
			date: selectedDate,
			time: selectedTime,
			status: 'confirmed', // Estado inicial
			reason: patientInfo.reason
		};

		setAppointments([...appointments, newAppointment]);
		console.log('Cita Confirmada:', newAppointment);

		// Opcional: Mostrar un mensaje de éxito y reiniciar el formulario
		setTimeout(() => {
			setCurrentStep(1);
			setSelectedDate(null);
			setSelectedTime(null);
			setSelectedDoctor(null);
			setPatientInfo({
				name: '', phone: '', email: '', reason: '', birthDate: '', gender: '', emergencyContact: ''
			});
		}, 2000);
	};

  // --- 4. SUBCOMPONENTES DE UI ---

  const Header = () => (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">CliniBook</h1>
              <p className="text-xs md:text-sm text-gray-500 hidden sm:block">Sistema de Citas Médicas</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-6 md:mb-8">
      <div className="flex items-center space-x-3 md:space-x-4">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
              currentStep >= step 
                ? 'bg-green-600 text-white shadow-lg shadow-green-200/50' 
                : 'bg-gray-100 text-gray-600 border border-gray-300'
            }`}>
              {currentStep > step ? (
                <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />
              ) : (
                step
              )}
            </div>
            {step < 3 && (
              <div className={`w-10 md:w-16 h-1 mx-2 md:mx-4 transition-all duration-300 ${
                currentStep > step ? 'bg-green-600' : 'bg-gray-200'
              }`}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const StepLabels = () => (
    <div className="flex justify-center mb-10 md:mb-12">
      <div className="flex items-center space-x-6 md:space-x-20">
        <div className="text-center w-24">
          <p className={`text-sm md:text-base font-medium ${currentStep === 1 ? 'text-green-600 font-bold' : 'text-gray-500'}`}>
            1. Doctor y Horario
          </p>
        </div>
        <div className="text-center w-24">
          <p className={`text-sm md:text-base font-medium ${currentStep === 2 ? 'text-green-600 font-bold' : 'text-gray-500'}`}>
            2. Datos Personales
          </p>
          
        </div>
        <div className="text-center w-24">
          <p className={`text-sm md:text-base font-medium ${currentStep === 3 ? 'text-green-600 font-bold' : 'text-gray-500'}`}>
            3. Confirmación
          </p>
        </div>
      </div>
    </div>
  );

  const DoctorSelection = () => (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Selecciona tu Especialista</h2>
        <p className="text-gray-600 text-base md:text-lg">Encuentra al doctor perfecto para tu necesidad</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
        {specialties.map((specialty, index) => (
          <button
            key={index}
            className={`flex items-center space-x-2 px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-gray-200 hover:border-green-500 transition-all text-sm md:text-base ${specialty.color}`}
            // Aquí se podría añadir lógica para filtrar doctores por especialidad
          >
            <span className="text-lg">{specialty.icon}</span>
            <span className="font-medium">{specialty.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {doctors.map(doctor => (
          <div
            key={doctor.id}
            className={`bg-white rounded-2xl shadow-md border-2 transition-all duration-300 hover:shadow-xl cursor-pointer ${
              selectedDoctor?.id === doctor.id ? 'border-green-500 ring-2 ring-green-200' : 'border-gray-100 hover:border-green-100'
            }`}
            onClick={() => setSelectedDoctor(doctor)}
          >
            <div className="p-5 md:p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={doctor.image}
                  alt={`Foto de ${doctor.name}`}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover flex-shrink-0"
                  // Fallback de imagen para el preview
				  onError={(e) => { (e.target as HTMLImageElement).onerror = null; (e.target as HTMLImageElement).src="https://placehold.co/80x80/cccccc/333333?text=Dr"; }}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 truncate mb-0.5">{doctor.name}</h3>
                  <p className="text-green-600 font-medium text-sm md:text-base mb-2">{doctor.specialty}</p>
                  <div className="flex items-center space-x-4 text-xs md:text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-500">★</span>
                      <span>{doctor.rating}</span>
                      <span>({doctor.reviews})</span>
                    </div>
                    <span className="hidden sm:inline">|</span>
                    <span>{doctor.experience} exp.</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xl md:text-2xl font-bold text-gray-900">${doctor.price}</p>
                  <p className="text-xs md:text-sm text-gray-500">consulta</p>
                </div>
              </div>
              
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="text-sm font-medium text-gray-700 mb-3">Horarios disponibles:</p>
                <div className="flex flex-wrap gap-2">
                  {doctor.availableTimes.slice(0, 4).map(time => (
                    <span key={time} className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
                      {time}
                    </span>
                  ))}
                  {doctor.availableTimes.length > 4 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{doctor.availableTimes.length - 4} más
                    </span>
                  )}
              </div>
            </div>
          </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DateTimeSelection = () => {
    const availableDates = getNextDays(21);
    
    return (
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Selector de fecha */}
          <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 h-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-5 flex items-center space-x-2">
              <Calendar className="w-6 h-6 text-green-600" />
              <span>Seleccionar Fecha</span>
            </h3>
            
            <div className="grid grid-cols-4 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1 md:pr-2 custom-scrollbar">
              {availableDates.map((date, index) => {
                const dateString = date.toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                const isToday = date.toDateString() === new Date().toDateString();
                
                return (
                  <button
                    key={index}
                    onClick={() => { setSelectedDate(dateString); setSelectedTime(null); }} // Reinicia la hora al cambiar la fecha
                    disabled={!selectedDoctor}
                    className={`p-3 rounded-xl border-2 transition-all text-center disabled:opacity-50 disabled:cursor-not-allowed ${
                      isSelected
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-gray-200 hover:border-green-300 hover:bg-green-50 bg-white'
                    }`}
                  >
                    <div className="text-xs font-medium uppercase text-gray-500">{formatDate(date).split(' ')[0].replace('.', '')}</div>
                    <div className="text-lg font-bold text-gray-800">{date.getDate()}</div>
                    {isToday && <div className="text-xs text-green-600 font-medium -mt-1">Hoy</div>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector de hora */}
          <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 h-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-5 flex items-center space-x-2">
              <Clock className="w-6 h-6 text-green-600" />
              <span>Seleccionar Hora</span>
            </h3>
            
            {selectedDate && selectedDoctor ? (
              <div className="grid grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1 custom-scrollbar">
                {selectedDoctor.availableTimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                      selectedTime === time
                        ? 'border-green-500 bg-green-50 text-green-800 font-semibold shadow-md'
                        : 'border-gray-200 hover:border-green-300 hover:bg-green-50 text-gray-800 bg-white'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 h-full flex flex-col justify-center items-center">
                <Clock className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p className="font-medium px-4">Selecciona primero un **Doctor** y una **Fecha** para ver las horas disponibles.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const PatientInfoForm = () => (
    <div className="max-w-2xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Información del Paciente</h2>
        <p className="text-gray-600 text-base md:text-lg">Completa tus datos para confirmar la cita</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre Completo *
              </label>
              <input
                type="text"
                required
                value={patientInfo.name}
                onChange={(e) => setPatientInfo({...patientInfo, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder="Juan Pérez García"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                required
                value={patientInfo.phone}
                onChange={(e) => setPatientInfo({...patientInfo, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder="+34 600 123 456"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={patientInfo.email}
                onChange={(e) => setPatientInfo({...patientInfo, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder="juan@email.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Nacimiento
              </label>
              <input
                type="date"
                value={patientInfo.birthDate}
                onChange={(e) => setPatientInfo({...patientInfo, birthDate: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                max={getCurrentDate()}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Género
              </label>
              <select
                value={patientInfo.gender}
                onChange={(e) => setPatientInfo({...patientInfo, gender: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              >
                <option value="">Seleccionar</option>
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
                <option value="other">Otro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contacto de Emergencia
              </label>
              <input
                type="tel"
                value={patientInfo.emergencyContact}
                onChange={(e) => setPatientInfo({...patientInfo, emergencyContact: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder="Teléfono o Nombre"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Motivo de la Cita *
            </label>
						<textarea
							required
							rows={3}
							value={patientInfo.reason}
							onChange={(e) => setPatientInfo({...patientInfo, reason: e.target.value})}
							className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
							placeholder="Describe brevemente el motivo de tu consulta (ej: Dolor de cabeza persistente, Revisión anual, etc.)"
						></textarea>
          </div>

          <div className="p-4 text-sm text-yellow-700 bg-yellow-100 rounded-xl flex items-start space-x-3 border border-yellow-300" role="alert">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-500" />
            <p>
              Los campos marcados con **\*** son obligatorios. Por favor, verifica la exactitud de tu información de contacto.
            </p>
          </div>
        </form>
      </div>
    </div>
  );

  const ConfirmationSummary = () => (
    <div className="max-w-xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Resumen y Confirmación Final</h2>
        <p className="text-gray-600 text-base md:text-lg">Revisa los detalles antes de confirmar tu cita.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6 md:space-y-8 border-t-4 border-green-500">
        {/* Resumen de la Cita */}
        <div className="border-b pb-6">
          <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center space-x-3">
            <Calendar className="w-6 h-6" />
            <span>Detalles de la Cita</span>
          </h3>
          <p className="text-gray-700 text-sm md:text-base mb-1">
            **Fecha:** <span className="font-semibold text-gray-900">{formatFullDate(selectedDate)}</span>
          </p>
          <p className="text-gray-700 text-sm md:text-base mb-1">
            **Hora:** <span className="font-bold text-lg text-red-600">{selectedTime}</span>
          </p>
					<p className="text-gray-700 text-sm md:text-base mb-1">
						**Doctor:** <span className="font-semibold text-gray-900">{selectedDoctor ? selectedDoctor.name : 'N/A'}</span> ({selectedDoctor ? selectedDoctor.specialty : 'N/A'})
					</p>
					<p className="text-gray-700 text-sm md:text-base">
						**Costo Estimado:** <span className="font-bold text-xl text-green-700">{selectedDoctor ? `$${selectedDoctor.price}` : 'N/A'}</span>
					</p>
        </div>

        {/* Resumen del Paciente */}
        <div className="border-b pb-6">
          <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center space-x-3">
            <UserCheck className="w-6 h-6" />
            <span>Información Personal</span>
          </h3>
          <p className="text-gray-700 text-sm md:text-base">
            **Paciente:** <span className="font-semibold">{patientInfo.name}</span>
          </p>
          <p className="text-gray-700 text-sm md:text-base">
            **Contacto:** {patientInfo.phone} / {patientInfo.email}
          </p>
          <div className="mt-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
            <p className="text-gray-700 text-sm italic font-medium">
              Motivo de la Cita: <span className="font-normal">{patientInfo.reason}</span>
            </p>
          </div>
        </div>

        {/* Nota de Confirmación */}
        <div className="bg-green-100 p-4 rounded-xl text-green-800 flex items-start space-x-3 border border-green-300">
          <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
          <p className="text-sm font-medium">
            Recibirás un correo electrónico y un mensaje de texto con los detalles de la cita una vez confirmada.
          </p>
        </div>
      </div>
    </div>
  );
  
  // Lógica para renderizar el contenido del paso actual
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <DoctorSelection />
            <div className="my-10 pt-8 border-t border-gray-100">
              <DateTimeSelection />
            </div>
          </>
        );
      case 2:
        return <PatientInfoForm />;
      case 3:
        return <ConfirmationSummary />;
      default:
        return <DoctorSelection />;
    }
  };

  // Lógica para renderizar los botones de navegación
  const renderFooter = () => (
    <div className="flex justify-between max-w-6xl mx-auto mt-8 md:mt-12 px-4 pb-4 md:pb-10 border-t pt-6">
      {currentStep > 1 ? (
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 px-4 md:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium text-sm md:text-base shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Anterior</span>
        </button>
      ) : (
        <div className="w-24 md:w-28"></div> // Placeholder para mantener el espacio
      )}

      {currentStep < 3 ? (
        <button
          onClick={handleNext}
          disabled={currentStep === 1 ? !isStep1Valid : !isStep2Valid}
          className={`flex items-center space-x-2 px-6 md:px-8 py-3 rounded-lg text-white font-semibold transition-all text-sm md:text-base shadow-md transform active:scale-95 ${
            (currentStep === 1 && isStep1Valid) || (currentStep === 2 && isStep2Valid)
              ? 'bg-green-600 hover:bg-green-700 shadow-green-400/50'
              : 'bg-green-300 cursor-not-allowed'
          }`}
        >
          <span>Siguiente</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      ) : (
        <button
          onClick={handleSubmitAppointment}
          className="flex items-center space-x-2 px-6 md:px-8 py-3 rounded-lg text-white font-semibold transition-all text-sm md:text-base bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-300/60 transform active:scale-95"
        >
          <CheckCircle className="w-5 h-5" />
          <span>Confirmar Cita</span>
        </button>
      )}
    </div>
  );

  // --- 5. ESTRUCTURA PRINCIPAL DEL COMPONENTE ---

  return (
	<div className="min-h-screen w-full bg-gray-50 font-sans">
      {/* Estilos para la barra de desplazamiento en los selectores de fecha/hora */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #aaa;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #888;
        }
      `}</style>

      <Header />
      <main className="max-w-7xl mx-auto pt-4 pb-20">
        <div className="p-4 md:p-8 bg-white shadow-2xl rounded-3xl mx-4 lg:mx-0">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-8">
            Agendar Nueva Cita Médica 💉
          </h2>
          
          <StepIndicator />
          <StepLabels />
          
          <div className="min-h-[500px]">
            {renderStep()}
          </div>

          {renderFooter()}
        </div>
      </main>
    </div>
  );
};

export default CliniBookAppointment;
