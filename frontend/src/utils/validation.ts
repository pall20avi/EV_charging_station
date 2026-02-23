import * as Yup from 'yup';

export const stationValidation = Yup.object({
  stationName: Yup.string().required('Station name is required'),
  address: Yup.string().required('Address is required'),
  pincode: Yup.string()
    .matches(/^\d{6}$/, 'Enter valid 6 digit pincode')
    .required('Pincode is required'),
  connector: Yup.string().required('Select connector type'),
  status: Yup.string().required('Select status'),
  locationUrl: Yup.string()
    .url('Enter valid URL')
    .required('Location URL is required')
});
