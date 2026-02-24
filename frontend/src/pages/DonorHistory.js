import React from "react";
import HistoryView from "./HistoryView";

const MyDonations = () => {
  const styles = {
    page: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      minHeight: '100vh',
      padding: '40px 20px',
      backgroundColor: '#f5f5f5', // light grey background
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    },
    container: {
      width: '100%',
      maxWidth: '900px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
      padding: '30px',
    },
    title: {
      fontSize: '26px',
      marginBottom: '20px',
      color: '#333',
      fontWeight: '600',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>My Donations</h2>
        <HistoryView
          
          label="ngo"
          url="http://localhost:5000/api/history/donor"
        />
      </div>
    </div>
  );
};

export default MyDonations;
