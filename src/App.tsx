import { Alert, Box, Button, Paper, Typography } from "@mui/material"
import { type JSX, useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import Column from "@/components/Column"
import Header from "@/components/Header"
import buyToken from "./api/buy-token"
import dequeueFirst from "./api/dequeue-first"
import getWaitingList from "./api/get-waitinglist"
import joinWaitlist from "./api/join-waitlist"
import leaveWaitlist from "./api/leave-waitlist"
import myPosition from "./api/my-position"
import { useWallet } from "./contexts/wallet"

const PlaceholderUser = ({
  name,
  position,
}: {
  name: string
  position: number
}): JSX.Element => (
  <Paper variant="outlined" sx={{ p: 1, textAlign: "center" }}>
    {`${position}. ${name}`}
  </Paper>
)

const App = (): JSX.Element => {
  const { error, getSigner } = useWallet()
  const [waitlist, setWaitlist] = useState<string[]>([])

  useEffect(() => {
    const loadQueue = async () => {
      try {
        const signer = await getSigner()
        const queue = await getWaitingList(signer)
        if (queue) {
          setWaitlist(queue)
        }
      } catch (err) {
        console.error("❌ Error loading queue:", err)
      }
    }

    loadQueue()
  }, [getSigner])

  const handleBuyToken = async () => {
    try {
      const signer = await getSigner()
      const promise = buyToken(signer)

      toast.promise(promise, {
        loading: "Buying token...",
        success: "Token bought successfully!",
        error: (err) => err?.reason || err?.message || "Error buying token",
      })

      await promise
    } catch {
      // Handled by toast
    }
  }

  const handleJoinWaitlist = async () => {
    try {
      const signer = await getSigner()
      const promise = joinWaitlist(signer)

      toast.promise(promise, {
        loading: "Joining waitlist...",
        success: "Joined waitlist successfully!",
        error: (err) => err?.reason || err?.message || "Error joining waitlist",
      })

      await promise

      const queue = await getWaitingList(signer)
      if (queue) {
        setWaitlist(queue)
      }
    } catch {
      // Handled by toast
    }
  }

  const handleLeaveWaitlist = async () => {
    try {
      const signer = await getSigner()
      const promise = leaveWaitlist(signer)

      toast.promise(promise, {
        loading: "Leaving waitlist...",
        success: "Left waitlist successfully!",
        error: (err) => err?.reason || err?.message || "Error leaving waitlist",
      })

      await promise

      const queue = await getWaitingList(signer)
      if (queue) {
        setWaitlist(queue)
      }
    } catch {
      // Handled by toast
    }
  }

  const handleCheckPosition = async () => {
    const signer = await getSigner()
    const result = await myPosition(signer)

    if (!result) {
      toast.error("Error checking position")
      return
    }

    if (!result.inList) {
      toast.error("You are not currently in the waitlist")
    } else {
      toast.success(`🎟️ You are #${result.position} in the waitlist`)
    }
  }

  const handleDequeueFirst = async () => {
    try {
      const signer = await getSigner()
      const promise = dequeueFirst(signer)

      toast.promise(promise, {
        loading: "Removing first user from waitlist...",
        success: "First user removed from waitlist",
        error: (err) =>
          err?.reason || err?.message || "Error removing first user",
      })

      await promise

      const queue = await getWaitingList(signer)
      if (queue) {
        setWaitlist(queue)
      }
    } catch {
      // Handled by toast
    }
  }

  return (
    <>
      <Toaster />
      <Header />

      <Box
        component="main"
        sx={{
          position: "fixed",
          top: { xs: "56px", md: "64px" },
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          bgcolor: "whitesmoke",
          overflow: "hidden",
          p: 2,
        }}
      >
        {error && (
          <Alert
            severity="warning"
            sx={{
              position: "absolute",
              top: 8,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1200,
            }}
          >
            {`Wallet connection error: ${error}`}
          </Alert>
        )}

        <Box sx={{ display: "flex", width: "100%", gap: 2 }}>
          <Column title="Controls">
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Admin
              </Typography>
              
              <Button
                variant="contained"
                color="error"
                sx={{
                  bgcolor: "#e53935",
                  "&:hover": { bgcolor: "#c62828" },
                }}
                onClick={handleDequeueFirst}
              >
                Take out first user
              </Button>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                User
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#43a047",
                    "&:hover": { bgcolor: "#2e7d32" },
                  }}
                  onClick={handleBuyToken}
                >
                  Buy token
                </Button>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#1e88e5",
                    "&:hover": { bgcolor: "#1565c0" },
                  }}
                  onClick={handleJoinWaitlist}
                >
                  Join waiting list
                </Button>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#fbc02d",
                    color: "black",
                    "&:hover": { bgcolor: "#f9a825" },
                  }}
                  onClick={handleLeaveWaitlist}
                >
                  Leave waiting list
                </Button>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#8e24aa",
                    "&:hover": { bgcolor: "#6a1b9a" },
                  }}
                  onClick={handleCheckPosition}
                >
                  Check position in waiting list
                </Button>
              </Box>
            </Paper>
          </Column>

          <Column title="Waiting List">
            {waitlist.map((name, index) => (
              <PlaceholderUser
                key={`${name}`}
                name={name}
                position={index + 1}
              />
            ))}
          </Column>
        </Box>
      </Box>
    </>
  )
}

export default App
