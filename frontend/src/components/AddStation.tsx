import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { stationService } from '../utils/api';
import { stationValidation } from '../utils/validation';

const AddStation: React.FC = () => {
  const navigate = useNavigate();

  const initialValues = {
    stationName: '',
    address: '',
    pincode: '',
    connector: 'CCS',
    status: 'Operational',
    locationUrl: ''
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8 col-md-10">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">
              <i className="bi bi-plus-circle me-2"></i>
              Add New Charging Station
            </h3>
          </div>
          
          <div className="card-body p-4">
            <Formik
              initialValues={initialValues}
              validationSchema={stationValidation}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                try {
                  await stationService.createStation(values);
                  alert('Station added successfully!');
                  navigate('/');
                } catch (error) {
                  alert('Something went wrong. Please try again.');
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting, touched, errors }) => (
                <Form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Station Name <span className="text-danger">*</span></label>
                      <Field name="stationName" className="form-control" placeholder="Enter station name" />
                      <ErrorMessage name="stationName" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Connector Type <span className="text-danger">*</span></label>
                      <Field as="select" name="connector" className="form-select">
                        <option value="CCS">CCS (Fast DC)</option>
                        <option value="Type 2">Type 2 (AC)</option>
                        <option value="CHAdeMO">CHAdeMO</option>
                      </Field>
                      <ErrorMessage name="connector" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-8 mb-3">
                      <label className="form-label fw-bold">Address <span className="text-danger">*</span></label>
                      <Field 
                        name="address" 
                        className="form-control" 
                        placeholder="Complete address with landmarks"
                      />
                      <ErrorMessage name="address" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label fw-bold">Pincode <span className="text-danger">*</span></label>
                      <Field name="pincode" className="form-control" placeholder="412412" />
                      <ErrorMessage name="pincode" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Status <span className="text-danger">*</span></label>
                      <Field as="select" name="status" className="form-select">
                        <option value="Operational">Operational</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Out of Order">Out of Order</option>
                      </Field>
                      <ErrorMessage name="status" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Google Maps Link <span className="text-danger">*</span></label>
                      <Field 
                        name="locationUrl" 
                        className="form-control" 
                        placeholder="https://maps.app.goo.gl/..."
                      />
                      <ErrorMessage name="locationUrl" component="div" className="text-danger small mt-1" />
                      <div className="form-text">Share exact Google Maps link</div>
                    </div>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary me-md-2"
                      onClick={() => navigate('/')}
                    >
                      <i className="bi bi-arrow-left me-1"></i>
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary px-4"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-save me-1"></i>
                          Add Station
                        </>
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStation;
