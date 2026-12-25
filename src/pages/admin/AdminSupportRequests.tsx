
import { Container, Typography } from "@mui/material";
import SupportRequestTable from "../../components/SupportRequestTable";

const AdminSupportRequests = () => {
  return (
    <Container maxWidth={false} sx={{ py: 3 }}>
      <Typography
        variant="h5"
        // fontWeight={700}
        sx={{ mb: 3 }}
      >
        Support Case Management
      </Typography>

      <SupportRequestTable />
    </Container>
  );
};

export default AdminSupportRequests;
