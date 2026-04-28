function calculateParkingFee(vehicleType, arrivalDate) {
    const departureDate = new Date();

    //Calculate the duration of parking in hours
    const durationMs = departureDate - arrivalDate;
    const durationHours = durationMs / (1000 * 60 * 60); // round up to the nearest hour
    //determine if arrival is day time (6:00am-6:59pm) or night time (7:00pm-5:59am)

    const hour = arrivalDate.getHours();
    const isDayTime = hour >= 6 && hour < 19; // day time is from 6:00am to 6:59pm

    //Automated fee calculation rules
    if (durationHours<3){
        switch (vehicleType){
            case 'Truck':
                return 2000;
            case 'personal Car': 
                return 2000;
            case 'Taxi':
                return 2000;
            case 'coaster':
                return 3000;
            case 'Boda-boda':
                return 1000;
        }
    } else{
        if (isDayTime){
            switch (vehicleType){
                case 'Truck':
                    return 5000;
                case 'personal Car' :
                    return 3000;
                case 'Taxi':
                    return 3000;
                case 'coaster':
                    return 4000;
                case 'Boda-boda':
                    return 2000;
            }
        }
    }


}
module.exports = calculateParkingFee; 
