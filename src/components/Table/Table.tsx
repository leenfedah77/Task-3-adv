
import "./Table.css";

interface Program {
  name: string;
  ageGroup: string;
  annualTuition: string;
  registrationFee: string;
  activityFee: string;
}

interface Service {
  name: string;
  cost: string;
}

const programs: Program[] = [
  { name: "Nursery", ageGroup: "2 - 3 Years", annualTuition: "$1,686", registrationFee: "$162", activityFee: "$12" },
  { name: "Pre-Kindergarten", ageGroup: "3 - 4 Years", annualTuition: "$2,686", registrationFee: "$220", activityFee: "$16" },
  { name: "Kindergarten", ageGroup: "4 - 5 Years", annualTuition: "$3,686", registrationFee: "$340", activityFee: "$20" },
];

const additionalServices: Service[] = [
  { name: "Before and After School Care", cost: "$120 / per month" },
  { name: "Language Immersion Program", cost: "$60 / per semester" },
  { name: "Transportation", cost: "$80 / per month" },
];

const Table = () => {
  return (
    <div className="fee-container">
      <div className="fee-header">
        <button className="fee-button">Our Features</button>
        <h2>Fee Structure</h2>
        <p>Our fee structure is transparent, and we strive to keep our fees competitive within the education sector. The fees vary based on the program, age group, and any additional services chosen.</p>
      </div>

      <div className="fee-table">
        <div className="table-header">
          <div>Program</div>
          <div>Age Group</div>
          <div>Annual Tuition</div>
          <div>Registration Fee</div>
          <div>Activity Fee</div>
        </div>

        {programs.map((program, idx) => (
          <div className="table-row" key={idx}>
            <div>{program.name}</div>
            <div>{program.ageGroup}</div>
            <div>{program.annualTuition}</div>
            <div>{program.registrationFee}</div>
            <div>{program.activityFee}</div>
          </div>
        ))}
      </div>

      <div className="additional-services">
        <h3>Additional Services</h3>
        {additionalServices.map((service, idx) => (
          <div className="service-row" key={idx}>
            <div>{service.name}</div>
            <div>{service.cost}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Table;