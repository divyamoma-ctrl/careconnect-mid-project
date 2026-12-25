



// import {
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   TextField,
//   MenuItem,
// } from "@mui/material";

// import type {
//   UseFormRegister,
//   FieldErrors,
// } from "react-hook-form";

// import type {
//   OpportunityPayload,
// } from "../../types/interface/volunteerOpportunity.interface";

// import DynamicInput from "../common/DynamicInput";

// interface OpportunityDialogFormProps {
//   register: UseFormRegister<OpportunityPayload>;
//   errors: FieldErrors<OpportunityPayload>;
//   onClose: () => void;
//   onSubmit: () => void;
//   isLoading: boolean;
//   isEdit: boolean;
// }

// const OpportunityDialogForm = ({
//   register,
//   errors,
//   onClose,
//   onSubmit,
//   isLoading,
//   isEdit,
// }: OpportunityDialogFormProps) => {
//   return (
//     <>
//       <DialogTitle>
//         {isEdit ? "Edit Opportunity" : "Create Opportunity"}
//       </DialogTitle>

//       <DialogContent>
//         {/* TITLE */}
//         <DynamicInput
//           label="Title"
//           type="text"
//           placeholder="Enter opportunity title"
//           register={register("title")}
//           error={!!errors.title}
//           helperText={errors.title?.message}
//         />

//         {/* DESCRIPTION */}
//         <DynamicInput
//           label="Description"
//           type="text"
//           placeholder="Enter opportunity description"
//           register={register("description")}
//           error={!!errors.description}
//           helperText={errors.description?.message}
//           multiline
//           rows={3}
//         />

//         {/* CATEGORY */}
//         <TextField
//           select
//           label="Category"
//           fullWidth
//           size="small"
//           margin="normal"
//           {...register("category")}
//           error={!!errors.category}
//           helperText={errors.category?.message}
//         >
//           {[
//             "Teaching Pod",
//             "Advocacy",
//             "Sanctuary",
//             "Awareness",
//             "Program Management",
//             "Education",
//             "Field Operations",
//             "Fundraising",
//           ].map((category) => (
//             <MenuItem key={category} value={category}>
//               {category}
//             </MenuItem>
//           ))}
//         </TextField>

//         {/* OPPORTUNITY TYPE */}
//         <TextField
//           select
//           label="Opportunity Type"
//           fullWidth
//           size="small"
//           margin="normal"
//           {...register("type")}
//           error={!!errors.type}
//           helperText={errors.type?.message}
//         >
//           <MenuItem value="volunteer">Volunteer</MenuItem>
//           <MenuItem value="career">Career</MenuItem>
//         </TextField>

//         {/* ICON */}
//         <TextField
//           select
//           label="Icon"
//           fullWidth
//           size="small"
//           margin="normal"
//           {...register("iconName")}
//           error={!!errors.iconName}
//           helperText={errors.iconName?.message}
//         >
//           {[
//             "BookOpen",
//             "Scale",
//             "Shield",
//             "Megaphone",
//             "Users",
//             "GraduationCap",
//             "HeartHandshake",
//             "Laptop",
//             "Building2",
//             "Technology",
//             "Administration",
//           ].map((icon) => (
//             <MenuItem key={icon} value={icon}>
//               {icon}
//             </MenuItem>
//           ))}
//         </TextField>

//         {/* COMPENSATION */}
//         <TextField
//           select
//           label="Compensation"
//           fullWidth
//           size="small"
//           margin="normal"
//           {...register("compensation")}
//           error={!!errors.compensation}
//           helperText={errors.compensation?.message}
//         >
//           {[
//             "Unpaid",
//             "Travel Reimbursement",
//             "Stipend",
//             "Paid",
//             "Food & Accommodation",
//           ].map((item) => (
//             <MenuItem key={item} value={item}>
//               {item}
//             </MenuItem>
//           ))}
//         </TextField>

//         {/* STATUS */}
//         <TextField
//           select
//           label="Status"
//           fullWidth
//           size="small"
//           margin="normal"
//           {...register("status")}
//           error={!!errors.status}
//           helperText={errors.status?.message}
//         >
//           <MenuItem value={true}>Active</MenuItem>
//           <MenuItem value={false}>Inactive</MenuItem>
//         </TextField>
//       </DialogContent>

//       <DialogActions>
//         <Button onClick={onClose} color="inherit">
//           Cancel
//         </Button>

//         <Button
//           onClick={onSubmit}
//           variant="contained"
//           disabled={isLoading}
//         >
//           {isLoading
//             ? "Saving..."
//             : isEdit
//               ? "Update Opportunity"
//               : "Create Opportunity"}
//         </Button>
//       </DialogActions>
//     </>
//   );
// };

// export default OpportunityDialogForm;




import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

import {
  Controller,
  type Control,
  type UseFormRegister,
  type FieldErrors,
} from "react-hook-form";

import type {
  OpportunityPayload,
} from "../../types/interface/volunteerOpportunity.interface";

import DynamicInput from "../common/DynamicInput";

interface OpportunityDialogFormProps {
  register: UseFormRegister<OpportunityPayload>;
  control: Control<OpportunityPayload>;
  errors: FieldErrors<OpportunityPayload>;
  onClose: () => void;
  onSubmit: () => void;
  isLoading: boolean;
  isEdit: boolean;
}

const OpportunityDialogForm = ({
  register,
  control,
  errors,
  onClose,
  onSubmit,
  isLoading,
  isEdit,
}: OpportunityDialogFormProps) => {
  return (
    <>
      <DialogTitle>
        {isEdit ? "Edit Opportunity" : "Create Opportunity"}
      </DialogTitle>

      <DialogContent>
        {/* TITLE */}
        <DynamicInput
          label="Title"
          type="text"
          placeholder="Enter opportunity title"
          register={register("title")}
          error={!!errors.title}
          helperText={errors.title?.message}
        />

        {/* DESCRIPTION */}
        <DynamicInput
          label="Description"
          type="text"
          placeholder="Enter opportunity description"
          register={register("description")}
          error={!!errors.description}
          helperText={errors.description?.message}
          multiline
          rows={3}
        />

        {/* CATEGORY */}
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Category"
              fullWidth
              size="small"
              margin="normal"
              error={!!errors.category}
              helperText={errors.category?.message}
            >
              {[
                "Teaching Pod",
                "Advocacy",
                "Sanctuary",
                "Awareness",
                "Program Management",
                "Education",
                "Field Operations",
                "Fundraising",
              ].map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        {/* OPPORTUNITY TYPE */}
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Opportunity Type"
              fullWidth
              size="small"
              margin="normal"
              error={!!errors.type}
              helperText={errors.type?.message}
            >
              <MenuItem value="volunteer">Volunteer</MenuItem>
              <MenuItem value="career">Career</MenuItem>
            </TextField>
          )}
        />

        {/* ICON */}
        <Controller
          name="iconName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Icon"
              fullWidth
              size="small"
              margin="normal"
              error={!!errors.iconName}
              helperText={errors.iconName?.message}
            >
              {[
                "BookOpen",
                "Scale",
                "Shield",
                "Megaphone",
                "Users",
                "GraduationCap",
                "HeartHandshake",
                "Laptop",
                "Building2",
                "Technology",
                "Administration",
              ].map((icon) => (
                <MenuItem key={icon} value={icon}>
                  {icon}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        {/* COMPENSATION */}
        <Controller
          name="compensation"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Compensation"
              fullWidth
              size="small"
              margin="normal"
              error={!!errors.compensation}
              helperText={errors.compensation?.message}
            >
              {[
                "Unpaid",
                "Travel Reimbursement",
                "Stipend",
                "Paid",
                "Food & Accommodation",
              ].map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        {/* STATUS */}
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <TextField
              select
              label="Status"
              fullWidth
              size="small"
              margin="normal"
              value={field.value}
              onChange={(event) => {
                field.onChange(event.target.value === "true");
              }}
              error={!!errors.status}
              helperText={errors.status?.message}
            >
              <MenuItem value="true">Active</MenuItem>
              <MenuItem value="false">Inactive</MenuItem>
            </TextField>
          )}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          onClick={onSubmit}
          variant="contained"
          disabled={isLoading}
        >
          {isLoading
            ? "Saving..."
            : isEdit
              ? "Update Opportunity"
              : "Create Opportunity"}
        </Button>
      </DialogActions>
    </>
  );
};

export default OpportunityDialogForm;
