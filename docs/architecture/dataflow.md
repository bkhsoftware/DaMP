Data Flow Diagram

Primary data flows:

a. Local Data Flow:
   User Input -> Local Database -> Meal Planning Algorithm -> User Interface

b. Cloud Sync Flow (when opted-in):
   Local Database <-> Sync Manager <-> API Gateway <-> Data Sync Service <-> Cloud Database

c. Food Database Updates:
   Food Database Service -> API Gateway -> Sync Manager -> Local Database
