import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { stationService } from '../utils/api';
import { Station } from '../utils/types';
import { stationValidation } from '../utils/validation';

const EditStation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [station, setStation] = useState<Station | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadStation(parseInt(id));
    }
  }, [id]);

  const loadStation = async (stationId: number) => {
    try {
      const allStations = await stationService.getStations();
      const foundStation = allStations.find(s => s.id === stationId);
      
      if (foundStation) {
        setStation(foundStation);
      } else {
        alert('Station not found');
        navigate('/');
      }
    } catch (error) {
      alert('Failed to load station');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-50">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!station) {
    return null;
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8 col-md-10">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-warning text-dark">
            <h3 className="mb-0">
              <i className="bi bi-pencil-square me-2"></i>
              Edit Station: {station.stationName}
            </h3>
          </div>
          
          <div className="card-body p-4">
            <Formik
              enableReinitialize
              initialValues={{
                stationName: station.stationName,
                address: station.address,
                pincode: station.pincode,
                connector: station.connector,
                status: station.status,
                locationUrl: station.locationUrl
              }}
              validationSchema={stationValidation}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  await stationService.updateStation(station.id, values);
                  alert('Station updated successfully!');
                  navigate('/');
                } catch (error) {
                  alert('Failed to update station');
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Station Name</label>
                      <Field name="stationName" className="form-control" />
                      <ErrorMessage name="stationName" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Connector Type</label>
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
                      <label className="form-label fw-bold">Address</label>
                      <Field name="address" className="form-control" />
                      <ErrorMessage name="address" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label fw-bold">Pincode</label>
                      <Field name="pincode" className="form-control" />
                      <ErrorMessage name="pincode" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Status</label>
                      <Field as="select" name="status" className="form-select">
                        <option value="Operational">Operational</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Out of Order">Out of Order</option>
                      </Field>
                      <ErrorMessage name="status" component="div" className="text-danger small mt-1" />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Location URL</label>
                      <Field name="locationUrl" className="form-control" />
                      <ErrorMessage name="locationUrl" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary me-md-2"
                      onClick={() => navigate('/')}
                    >
                      <i className="bi bi-arrow-left me-1"></i>
                      Back
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-warning px-4"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-1"></i>
                          Update Station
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

export default EditStation;
