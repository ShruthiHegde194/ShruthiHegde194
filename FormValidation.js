import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
    TextField
} from "@mui/material";
import { useState } from 'react';
 
function FormValidation() { 
  const [name, setName] = useState(''); 
  const [selectedOption, setSelectedOption] = useState(''); 
  const [errors, setErrors] = useState({ name: '', selectedOption: '' }); 
  const handleSubmit = (event) => { 
    event.preventDefault();
    let isValid = true; 
    let errors = { name: '', selectedOption: '' }; 
    if (!name) { 
      errors.name = 'Name is required'; 
      isValid = false; 
    } 
    if (!selectedOption) { 
      errors.selectedOption = 'Please select an option'; 
      isValid = false; 
    } 
    setErrors(errors); 
    if (isValid) { 
      alert('Form submitted successfully!'); 
    } 
  }; 
 
  return ( 
    <Box component="form" onSubmit={handleSubmit}  
    sx={{ maxWidth: 400, margin: 'auto' }}> 
      <TextField 
        label="Name" 
        variant="outlined" 
        fullWidth 
        margin="normal" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        error={Boolean(errors.name)} 
        helperText={errors.name} 
      /> 
      <FormControl fullWidth margin="normal"  
      error={Boolean(errors.selectedOption)}> 
        <InputLabel>Choose Option</InputLabel> 
        <Select 
          value={selectedOption} 
          onChange={(e) => setSelectedOption(e.target.value)} 
          label="Choose Option" 
        > 
          <MenuItem value=""> 
            <em>None</em> 
          </MenuItem> 
          <MenuItem value="option1">Option 1</MenuItem> 
          <MenuItem value="option2">Option 2</MenuItem> 
        </Select> 
        <FormHelperText>{errors.selectedOption}</FormHelperText> 
      </FormControl> 
      <Button type="submit" variant="contained" fullWidth  
      sx={{ mt: 2 }}> 
        Submit 
      </Button> 
    </Box> 
  ); 
} 
 
export default FormValidation;