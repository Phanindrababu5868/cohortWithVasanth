// Build a 3-step wizard form with Next/Back navigation and a final summary page.

// Step 1: Name and Email fields
// Step 2: Address and City fields
// Step 3: Summary showing all entered data
// Next button to advance steps
// Back button to go to previous step
// Step indicator showing current step (e.g., Step 1 of 3)
// Submit button on the final step




import { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: ''
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts correcting input
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
  };

  // Validate current step
  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }

      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
      ) {
        newErrors.email = 'Enter a valid email address';
      }
    }

    if (step === 2) {
      if (!formData.address.trim()) {
        newErrors.address = 'Address is required';
      }

      if (!formData.city.trim()) {
        newErrors.city = 'City is required';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Next step
  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  // Previous step
  const handleBack = () => {
    setErrors({});
    setStep(prev => prev - 1);
  };

  // Reusable input
  const renderInput = (name, label, type = 'text') => (
    <div style={{ marginBottom: 15 }}>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={`Enter ${label}`}
        value={formData[name]}
        onChange={handleChange}
        style={{
          display: 'block',
          width: '100%',
          padding: 10,
          marginTop: 5,
          boxSizing: 'border-box',
          border: errors[name]
            ? '1px solid red'
            : '1px solid gray',
          borderRadius: 5
        }}
      />

      {errors[name] && (
        <p style={{ color: 'red', fontSize: 13, margin: '5px 0' }}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div style={{
      maxWidth: 500,
      margin: '0 auto',
      padding: 20
    }}>

      <h2>Multi-Step Form</h2>

      <p>Step {step} of 3</p>

      {/* Progress bar */}
      <div style={{
        height: 8,
        background: '#ddd',
        borderRadius: 10,
        marginBottom: 25
      }}>
        <div style={{
          height: '100%',
          width: `${(step / 3) * 100}%`,
          background: 'blue',
          borderRadius: 10
        }} />
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h3>Personal Information</h3>

          {renderInput('name', 'Name')}

          {renderInput('email', 'Email', 'email')}
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h3>Address Information</h3>

          {renderInput('address', 'Address')}

          {renderInput('city', 'City')}
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h3>Summary</h3>

          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Address:</strong> {formData.address}</p>
          <p><strong>City:</strong> {formData.city}</p>

          <h3>Form Completed!</h3>
        </div>
      )}

      {/* Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 25
      }}>

        {step > 1 && (
          <button onClick={handleBack}>
            Back
          </button>
        )}

        {step < 3 && (
          <button onClick={handleNext}>
            Next
          </button>
        )}

      </div>

    </div>
  );
}
