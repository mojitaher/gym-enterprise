import { useState } from "react";

import { Button } from "../../../../shared/ui/atoms/button/button";
import { ListItem } from "../../../../shared/ui/molcoule/listItem/listItem";
import { Search } from "../../../../shared/ui/molcoule/search/search";

import { removeSpaces } from "../../../../shared/utils/string.utils";


import Classes from "./styles/trainees.module.css";
import { TRAINEES_DATA } from "./mockData/traineeMockData";
import ProfileDelete from '../../../../assets/icons/profileDelete.svg'
import AddIcon from '../../../../assets/icons/add.svg'
import { useNavigate } from "react-router-dom";
export default function Trainees() {
  const [searchQuery, setSearchQuery] = useState("");
const navigate = useNavigate();

const handleTraineeDetails = (id: string) => {
  navigate(`/dashboard/manager/trainees/${id}`);
};
  const normalizedQuery = removeSpaces(
    searchQuery.toLowerCase()
  );

  const filteredTrainees = TRAINEES_DATA.filter((trainee) =>
    removeSpaces(
      `${trainee.firstName} ${trainee.lastName}`.toLowerCase()
    ).includes(normalizedQuery)
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <section className={Classes.container}>
      <h2 className={Classes.title}>
        Trainees
      </h2>

      <div className={Classes.actions}>
        <Button
          variant="secondary"
          size="large"
          type="button"
          className={Classes.actionButton}
        >
          Tuition Fees
        </Button>

        <Button
          variant="primary"
          size="large"
          type="button"
          className={Classes.actionButton}
          endIcon={<img src={AddIcon} alt="add"></img>}
        >
          Add Trainee
        </Button>
      </div>

      <div className={Classes.searchContainer} dir="ltr">
        <Search
          placeholder="Search..."
          value={searchQuery}
          onChange={handleSearch}
          onSearch={handleSearch}
        />
      </div>

      <div className={Classes.traineesList}>
        {filteredTrainees.length > 0 ? (
          filteredTrainees.map((trainee) => (
            <ListItem
              key={trainee.id}
              avatar={trainee.avatar}
              username={`${trainee.firstName} ${trainee.lastName}`}
              className={Classes.traineeItem}
              icon={ProfileDelete}
              onClick={() => handleTraineeDetails(trainee.id)}
            />
          ))
        ) : (
          <p className={Classes.emptyMessage}>
            No trainees found
          </p>
        )}
      </div>
    </section>
  );
}