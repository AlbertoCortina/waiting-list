import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import type { JSX, ReactNode } from "react"

interface Props {
  title: ReactNode
  children?: ReactNode
}

const Column = ({ title, children }: Props): JSX.Element => {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h5"
        textAlign="center"
        sx={{ textDecoration: "underline", mb: 2 }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {children}
      </Box>
    </Paper>
  )
}

export default Column
