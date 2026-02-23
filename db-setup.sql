USE master;


CREATE DATABASE ChargingStations;
GO
USE ChargingStations;



CREATE TABLE stations (
    id INT IDENTITY(1,1) PRIMARY KEY,
    stationName NVARCHAR(100) NOT NULL,
    address NVARCHAR(255) NOT NULL,
    pincode NVARCHAR(10),
    connector NVARCHAR(50) NOT NULL,
    status NVARCHAR(20) NOT NULL,
    locationUrl NVARCHAR(500),
    createdDate DATETIME2 DEFAULT GETDATE()
);


-- 10 sample stations
INSERT INTO stations (stationName, address, pincode, connector, status, locationUrl) VALUES
('Sirur Fast Charger', 'Main Road, Sirur', '412412', 'CCS', 'Operational', 'https://goo.gl/maps/sirur'),
('Pune Highway Station', 'Mumbai-Pune Expressway', '411014', 'Type 2', 'Maintenance', 'https://goo.gl/maps/pune'),
('Bandra EV Point', 'Bandra West, Mumbai', '400050', 'CCS', 'Operational', 'https://goo.gl/maps/bandra'),
('Nashik City Charge', 'Mumbai-Nashik Road', '422010', 'Type 2', 'Operational', 'https://goo.gl/maps/nashik'),
('Aurangabad Station 1', 'CIDCO N1 Road', '431003', 'CCS', 'Maintenance', 'https://goo.gl/maps/aurangabad'),
('Nagpur Zero Mile', 'Sitabuldi, Nagpur', '440001', 'Type 2', 'Operational', 'https://goo.gl/maps/nagpur'),
('Kolhapur Main', 'Rajaram Road', '416008', 'CCS', 'Operational', 'https://goo.gl/maps/kolhapur'),
('Solapur Industrial', 'Hotgi Industrial Area', '413001', 'Type 2', 'Maintenance', 'https://goo.gl/maps/solapur'),
('Latur City Point', 'Ambajogai Road', '413512', 'CCS', 'Operational', 'https://goo.gl/maps/latur'),
('Beed Highway', 'Sailu Road', '431122', 'Type 2', 'Operational', 'https://goo.gl/maps/beed');


SELECT * FROM stations;
