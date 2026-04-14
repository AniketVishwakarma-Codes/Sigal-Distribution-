import PropTypes from 'prop-types';

// Currency mapping based on provided data
const currencyMap = {
  GBP: '£',
  USD: '$',
  EUR: '€',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  // Add more currencies as needed
};

const CurrencyIcon = ({ name }) => {
  // Get the currency icon or fallback to the name
  const icon = currencyMap[name] || name;

  return <span className="currency-icon">{icon}</span>;
};

CurrencyIcon.propTypes = {
  name: PropTypes.string.isRequired,
};

export default CurrencyIcon;