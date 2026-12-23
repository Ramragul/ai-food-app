// Version 1 

// import {
//   Box,
//   Input,
//   Button,
//   VStack,
//   Text,
//   Select,
//   Progress,
//   Spinner,
//   Fade
// } from "@chakra-ui/react";
// import { useState } from "react";
// import api from "../utils/api";
// import { useAuth } from "../context/AuthContext";

// const Signup = () => {
//   const [step, setStep] = useState(0);
//   const { login } = useAuth();

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const [form, setForm] = useState({
//     name: "",
//     nickname: "Macha",
//     mobile: "",
//     email: "",
//     age_range: "18-25",
//     gender: "Male",
//     goal: "LOSS",
//     password: ""
//   });

//   const handleNext = () => setStep((s) => s + 1);

//   const handleSubmit = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const res = await api.post("/auth/signup", form);

//       login(res.data);
//     } catch (err: any) {
//       setError(
//         err?.response?.data?.message ||
//           "Something went wrong macha. Try again."
//       );
//       setLoading(false);
//     }
//   };

//   const progressValue = ((step + 1) / 4) * 100;

//   return (
//     <Box
//       minH="100vh"
//       bg="linear-gradient(135deg,#eaf6ff,#b9e2fd)"
//       display="flex"
//       alignItems="center"
//       justifyContent="center"
//     >
//       <Box
//         bg="white"
//         p={8}
//         borderRadius="2xl"
//         w="350px"
//         boxShadow="0 10px 30px rgba(0,0,0,0.1)"
//         position="relative"
//       >
//         {/* Progress Bar */}
//         <Progress
//           value={progressValue}
//           size="xs"
//           borderRadius="full"
//           mb={6}
//           bg="#e6f4ff"
//           sx={{
//             "& > div": {
//               background: "linear-gradient(90deg,#7dd3fc,#38bdf8)"
//             }
//           }}
//         />

//         <VStack spacing={4}>
//           <Text fontSize="xl" fontWeight="bold" color="gray.700">
//             {["Tell me about you", "Contact info", "Profile", "Security"][step]}
//           </Text>

//           {/* STEP 1 */}
//           {step === 0 && (
//             <>
//               <Input
//                 placeholder="Your Name"
//                 _focus={{ borderColor: "#38bdf8", boxShadow: "0 0 0 1px #38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, name: e.target.value })
//                 }
//               />

//               <Select
//                 borderRadius="xl"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 bg="#f0f9ff"
//                 onChange={(e) =>
//                   setForm({ ...form, nickname: e.target.value })
//                 }
//               >
//                 <option>Macha</option>
//                 <option>Nanba</option>
//                 <option>Dear</option>
//                 <option>Buddy</option>
//                 <option>Sir</option>
//                 <option>Ma’am</option>
//               </Select>
//             </>
//           )}

//           {/* STEP 2 */}
//           {step === 1 && (
//             <>
//               <Input
//                 placeholder="Mobile"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, mobile: e.target.value })
//                 }
//               />
//               <Input
//                 placeholder="Email (optional)"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, email: e.target.value })
//                 }
//               />
//             </>
//           )}

//           {/* STEP 3 */}
//           {step === 2 && (
//             <>
//               <Select
//                 bg="#f0f9ff"
//                 borderRadius="xl"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, age_range: e.target.value })
//                 }
//               >
//                 <option>18-25</option>
//                 <option>26-35</option>
//                 <option>36-45</option>
//                 <option>45+</option>
//               </Select>

//               <Select
//                 bg="#f0f9ff"
//                 borderRadius="xl"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, gender: e.target.value })
//                 }
//               >
//                 <option>Male</option>
//                 <option>Female</option>
//               </Select>

//               <Select
//                 bg="#f0f9ff"
//                 borderRadius="xl"
//                 _focus={{ borderColor: "#38bdf8" }}
//                 onChange={(e) =>
//                   setForm({ ...form, goal: e.target.value })
//                 }
//               >
//                 <option value="LOSS">Weight Loss</option>
//                 <option value="GAIN">Weight Gain</option>
//                 <option value="MAINTAIN">Maintain</option>
//               </Select>
//             </>
//           )}

//           {/* STEP 4 */}
//           {step === 3 && (
//             <Input
//               type="password"
//               placeholder="Password"
              
//               _focus={{ borderColor: "#38bdf8" }}
//               onChange={(e) =>
//                 setForm({ ...form, password: e.target.value })
//               }
//             />
//           )}

//           {/* ERROR MESSAGE */}
//           {error && (
//             <Fade in={true}>
//               <Box
//                 bg="#ffe4e6"
//                 color="#b91c1c"
//                 p={2}
//                 borderRadius="md"
//                 fontSize="sm"
//                 w="100%"
//                 textAlign="center"
//               >
//                 {error}
//               </Box>
//             </Fade>
//           )}

//           {/* BUTTON */}
//           {step < 3 ? (
//             <Button
//               w="100%"
//               bg="linear-gradient(90deg,#38bdf8,#0ea5e9)"
//               color="white"
//               _hover={{ opacity: 0.9 }}
//               onClick={handleNext}
//             >
//               Next →
//             </Button>
//           ) : (
//             <Button
//               w="100%"
//               bg="linear-gradient(90deg,#38bdf8,#0ea5e9)"
//               color="white"
//               _hover={{ opacity: 0.9 }}
//               onClick={handleSubmit}
//               isDisabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <Spinner size="sm" mr={2} /> Creating...
//                 </>
//               ) : (
//                 "Start Journey 🔥"
//               )}
//             </Button>
//           )}

//           {/* LOADING TEXT */}
//           {loading && (
//             <Text fontSize="sm" color="gray.500">
//               Setting up your journey...
//             </Text>
//           )}
//         </VStack>
//       </Box>
//     </Box>
//   );
// };

// export default Signup;

// Version 2 - AGE Range removed and DOB added

import {
  Box,
  Input,
  Button,
  VStack,
  Text,
  Select,
  Progress,
  Spinner,
  Fade
} from "@chakra-ui/react";
import { useState } from "react";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const [step, setStep] = useState(0);
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

const [form, setForm] = useState({
  name: "",
  nickname: "Macha",
  mobile: "",
  email: "",
  date_of_birth: "",
  gender: "Male",
  goal: "LOSS",
  password: ""
});

  const handleNext = () => setStep((s) => s + 1);

const handleNext = () => {
  setError("");

  if (step === 2) {
    if (!form.date_of_birth) {
      setError("Please select your date of birth.");
      return;
    }

    const dob = new Date(`${form.date_of_birth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(dob.getTime()) || dob > today) {
      setError("Please enter a valid date of birth.");
      return;
    }
  }

  setStep((s) => s + 1);
};

  const progressValue = ((step + 1) / 4) * 100;

  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg,#eaf6ff,#b9e2fd)"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Box
        bg="white"
        p={8}
        borderRadius="2xl"
        w="350px"
        boxShadow="0 10px 30px rgba(0,0,0,0.1)"
        position="relative"
      >
        {/* Progress Bar */}
        <Progress
          value={progressValue}
          size="xs"
          borderRadius="full"
          mb={6}
          bg="#e6f4ff"
          sx={{
            "& > div": {
              background: "linear-gradient(90deg,#7dd3fc,#38bdf8)"
            }
          }}
        />

        <VStack spacing={4}>
          <Text fontSize="xl" fontWeight="bold" color="gray.700">
            {["Tell me about you", "Contact info", "Profile", "Security"][step]}
          </Text>

          {/* STEP 1 */}
          {step === 0 && (
            <>
              <Input
                placeholder="Your Name"
                _focus={{ borderColor: "#38bdf8", boxShadow: "0 0 0 1px #38bdf8" }}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <Select
                borderRadius="xl"
                _focus={{ borderColor: "#38bdf8" }}
                bg="#f0f9ff"
                onChange={(e) =>
                  setForm({ ...form, nickname: e.target.value })
                }
              >
                <option>Macha</option>
                <option>Nanba</option>
                <option>Dear</option>
                <option>Buddy</option>
                <option>Sir</option>
                <option>Ma’am</option>
              </Select>
            </>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <>
              <Input
                placeholder="Mobile"
                _focus={{ borderColor: "#38bdf8" }}
                onChange={(e) =>
                  setForm({ ...form, mobile: e.target.value })
                }
              />
              <Input
                placeholder="Email (optional)"
                _focus={{ borderColor: "#38bdf8" }}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </>
          )}

          {/* STEP 3 */}
{/* STEP 3 */}
{step === 2 && (
  <>
    <Box w="100%">
      <Text fontSize="sm" fontWeight="semibold" mb={2} color="gray.600">
        Date of Birth
      </Text>

      <Input
        type="date"
        value={form.date_of_birth}
        max={new Date(
          Date.now() - new Date().getTimezoneOffset() * 60000
        ).toISOString().slice(0, 10)}
        bg="#f0f9ff"
        borderRadius="xl"
        _focus={{ borderColor: "#38bdf8" }}
        onChange={(e) =>
          setForm({ ...form, date_of_birth: e.target.value })
        }
      />

      <Text fontSize="xs" color="gray.500" mt={1}>
        Your DOB helps NEKA calculate personalised nutrition targets.
      </Text>
    </Box>

    <Select
      value={form.gender}
      bg="#f0f9ff"
      borderRadius="xl"
      _focus={{ borderColor: "#38bdf8" }}
      onChange={(e) =>
        setForm({ ...form, gender: e.target.value })
      }
    >
      <option value="Male">Male</option>
      <option value="Female">Female</option>
    </Select>

    <Select
      value={form.goal}
      bg="#f0f9ff"
      borderRadius="xl"
      _focus={{ borderColor: "#38bdf8" }}
      onChange={(e) =>
        setForm({ ...form, goal: e.target.value })
      }
    >
      <option value="LOSS">Weight Loss</option>
      <option value="GAIN">Weight Gain</option>
      <option value="MAINTAIN">Maintain</option>
    </Select>
  </>
)}

          {/* STEP 4 */}
          {step === 3 && (
            <Input
              type="password"
              placeholder="Password"
              
              _focus={{ borderColor: "#38bdf8" }}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <Fade in={true}>
              <Box
                bg="#ffe4e6"
                color="#b91c1c"
                p={2}
                borderRadius="md"
                fontSize="sm"
                w="100%"
                textAlign="center"
              >
                {error}
              </Box>
            </Fade>
          )}

          {/* BUTTON */}
          {step < 3 ? (
            <Button
              w="100%"
              bg="linear-gradient(90deg,#38bdf8,#0ea5e9)"
              color="white"
              _hover={{ opacity: 0.9 }}
              onClick={handleNext}
            >
              Next →
            </Button>
          ) : (
            <Button
              w="100%"
              bg="linear-gradient(90deg,#38bdf8,#0ea5e9)"
              color="white"
              _hover={{ opacity: 0.9 }}
              onClick={handleSubmit}
              isDisabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" mr={2} /> Creating...
                </>
              ) : (
                "Start Journey 🔥"
              )}
            </Button>
          )}

          {/* LOADING TEXT */}
          {loading && (
            <Text fontSize="sm" color="gray.500">
              Setting up your journey...
            </Text>
          )}
        </VStack>
      </Box>
    </Box>
  );
};

export default Signup;