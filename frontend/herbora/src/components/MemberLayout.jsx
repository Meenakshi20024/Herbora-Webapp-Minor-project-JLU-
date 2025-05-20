import { useState } from 'react';
import AddMemberSection from './AddMemberSection';
import MembersSection from './MembersSection';

function MemberLayout() {
  const [members, setMembers] = useState([]);

  const addMember = (name) => {
    setMembers([...members, name]);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Community Members Section - Left Side */}
        <div className="col-md-6">
          <MembersSection members={members} />
        </div>

        {/* Add Member Section - Right Side */}
        <div className="col-md-6">
          <AddMemberSection addMember={addMember} />
        </div>
      </div>
    </div>
  );
}

export default MemberLayout;
