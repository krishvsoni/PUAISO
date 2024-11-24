import { del, post } from "./API";

const isParticipantInTeam = (teamDetails, uniqueID) => {
  return teamDetails.members.some((member) => member.uniqueID === uniqueID);
};

const handleTeamRegister = async (
  teamDetails,
  newMember,
  pptLink,
  setIsRegistering,
  navigate
) => {
  const validPptLinkRegex =
    /^(https?:\/\/(drive\.google\.com|docs\.google\.com|onedrive\.live\.com|.*\.(pptx?|pdf)))$/;

  if (teamDetails.members.length < teamDetails.teamSize) {
    alert("All team members must join before registering.");
    return;
  }

  if (!pptLink) {
    alert("PPT link is required.");
    return;
  }

  try {
    setIsRegistering(true); // Disable the button and show "Registering"

    const response = await post("/api/register-team", {
      teamId: teamDetails.teamId,
      uniqueID: newMember.uniqueID,
      pptLink,
    });

    if (response.status === 200) {
      alert("Team Registered Successfully");
      navigate("/Dashboard");
    }
  } catch (error) {
    if (error.response && error.response.status === 403) {
      alert(error.response.data.message);
    } else if (error.response && error.response.status === 400) {
      alert(error.response.data.message);
    } else if (error.response && error.response.status === 404) {
      alert(error.response.data.message);
    } else {
      console.error("Failed to register team:", error);
      alert("Registration failed, please try again.");
    }
  } finally {
    setIsRegistering(false); // Enable the button again
  }
};

const handleDeleteTeam = async (
  teamDetails,
  newMember,
  setIsSubmitting,
  navigate
) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this team? This action cannot be undone."
  );
  if (!confirmDelete) return;

  try {
    setIsSubmitting(true); // Optional: set loading state
    const response = await del("/api/delete-team", {
      data: {
        teamId: teamDetails.teamId,
        uniqueID: newMember.uniqueID, // Pass the unique ID of the user
      },
    });

    if (response.status === 200) {
      alert("Team deleted successfully.");
      navigate("/Dashboard"); // Redirect to another page after deletion
    }
  } catch (error) {
    console.error("Error deleting team:", error);
    alert(
      "Error deleting team: " +
        (error.response?.data?.message || "Please try again.")
    );
  } finally {
    setIsSubmitting(false); // Reset loading state
  }
};

const handleLeaveTeam = async (
  teamDetails,
  newMember,
  setTeamDetails,
  navigate
) => {
  const confirmLeave = window.confirm(
    "Are you sure you want to leave the team?"
  );
  if (!confirmLeave) return;

  try {
    const response = await post("/api/leave-team", {
      teamId: teamDetails.teamId,
      email: newMember.email.trim(),
      uniqueID: newMember.uniqueID,
    });

    if (response.status === 200) {
      setTeamDetails((prevState) => ({
        ...prevState,
        members: prevState.members.filter(
          (member) => member.email !== newMember.email
        ),
      }));
      alert("You have successfully left the team.");
      navigate("/Dashboard");
    }
  } catch (error) {
    console.log("Error leaving team:", error);
    alert(
      "Error leaving team: " +
        (error.response?.data?.message || "Please try again.")
    );
  }
};

const handleAddMember = async (
  e,
  newMember,
  teamDetails,
  setTeamDetails,
  setNewMember,
  setIsSubmitting
) => {
  e.preventDefault();

  if (
    !newMember.name ||
    !newMember.email ||
    !newMember.phone ||
    !newMember.uniqueID
  ) {
    alert("Please fill out all fields.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(newMember.email)) {
    alert("Please enter a valid email address.");
    return;
  }

  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(newMember.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  const isDuplicateMember = teamDetails.members.some(
    (member) => member.email === newMember.email
  );

  if (isDuplicateMember) {
    alert(
      "A member with this email or phone or name is already part of the team."
    );
    return;
  }

  try {
    setIsSubmitting(true); // Start loading state

    const response = await post("/api/join-team", {
      teamCode: teamDetails.teamCode,
      ...newMember,
    });

    if (response.status === 200) {
      setTeamDetails((prevState) => ({
        ...prevState,
        members: [...prevState.members, response.data],
      }));
      setNewMember({
        uniqueID: response.data.uniqueID,
        name: response.data.name,
        email: response.data.email,
        phone: response.data.phone,
      });
    }
  } catch (error) {
    console.error(
      "Error adding member:",
      error.response?.data?.message || "Please try again."
    );
  } finally {
    setIsSubmitting(false); // End loading state
  }
};

const handleRemoveMember = async (
  memberEmail,
  teamDetails,
  newMember,
  setTeamDetails,
  setIsSubmitting
) => {
  const confirmRemove = window.confirm(
    "Are you sure you want to remove this member?"
  );
  if (!confirmRemove) return;

  try {
    setIsSubmitting(true); // Start loading state

    const response = await post("/api/remove-member", {
      teamId: teamDetails.teamId,
      email: memberEmail,
      uniqueID: newMember.uniqueID,
    });

    if (response.status === 200) {
      setTeamDetails((prevState) => ({
        ...prevState,
        members: prevState.members.filter(
          (member) => member.email !== memberEmail
        ),
      }));
      alert("Member removed successfully.");
    }
  } catch (error) {
    console.error("Error removing member:", error);
    alert(
      "Error removing member: " +
        (error.response?.data?.message || "Please try again.")
    );
  } finally {
    setIsSubmitting(false); // End loading state
  }
};

export {
  isParticipantInTeam,
  handleTeamRegister,
  handleDeleteTeam,
  handleLeaveTeam,
  handleAddMember,
  handleRemoveMember,
};
