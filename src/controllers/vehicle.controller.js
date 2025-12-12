//controller functions for vehicle routes
const prisma = require('../prisma');

// GET /vehicles
exports.getAllVehicles = async (req, res) => {
  // Logic to get all vehicles
  try{
    const vehicles = await prisma.vehicle.findMany();
    res.send('Get all vehicles');
    res.json({
        status: 'success',
        message: 'Vehicle retrieved successfully',
        data: vehicles
    });
  } catch (error) {
    console.error('Error fetching rooms:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch rooms' },
    });
  }
  
};

// GET /vehicles/:id
exports.getVehicleById = async (req, res) => {
    const vehicleId = req.params.id;
    if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  
  
    // Logic to get a vehicle by ID
    res.send(`Get vehicle with ID: ${vehicleId}`);
    
};

// POST / vehicle
exports.createVehicle = (req, res) => {
    const vehicleData = req.body;
    // Logic to create a new vehicle
    res.send('Create a new vehicle');
};

// PUT / vehicle
exports.updateVehicle = (req, res) => {
    const vehicleId = req.params.id;
    const vehicleData = req.body;
    // Logic to update a vehicle by ID
    res.send(`Update vehicle with ID: ${vehicleId}`);
};

// DELETE/ vehicle
exports.deleteVehicle = (req, res) => {
    const vehicleId = req.params.id;
    // Logic to delete a vehicle by ID
    res.send(`Delete vehicle with ID: ${vehicleId}`);
};
