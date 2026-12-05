// src/store/slices/attendanceSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

// ✅ Mapper to ensure consistent field names between Backend and Frontend
const mapAttendanceRecord = (record) => ({
  ...record,
  // Map user IDs
  userId: record.user_id || record.userId || null,
  employeeId: record.employee_id || record.employeeId || null,
  // Map photos
  punchInPhoto: record.punch_in_photo || record.punchInPhoto || null,
  punchOutPhoto: record.punch_out_photo || record.punchOutPhoto || null,
  // Map timings
  punchIn: record.punch_in || record.punchIn || null,
  punchOut: record.punch_out || record.punchOut || null,
  // Map shift data
  isLate: record.is_late || record.isLate || false,
  lateByMinutes: record.late_by_minutes || record.lateByMinutes || 0,
  earlyExitMinutes: record.early_exit_minutes || record.earlyExitMinutes || 0,
  shiftName: record.shift_name || record.shiftName || null,
});

export const fetchAttendance = createAsyncThunk(
  "attendance/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/attendance");
      const list = Array.isArray(data) ? data : (data?.data || []);
      return list.map(mapAttendanceRecord);
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.detail || "Failed to load attendance"
      );
    }
  }
);

export const createAttendance = createAsyncThunk(
  "attendance/create",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/attendance", payload);
      return mapAttendanceRecord(data);
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.detail || "Failed to save attendance"
      );
    }
  }
);

export const completeAttendance = createAsyncThunk(
  "attendance/complete",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/attendance/${id}`, payload);
      return mapAttendanceRecord(data);
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.detail || "Failed to complete attendance"
      );
    }
  }
);

const initialState = {
  list: [],
  loading: false,
  saving: false,
  error: "",
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    clearAttendanceError(state) {
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload || [];
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load attendance";
      })
      .addCase(createAttendance.pending, (state) => {
        state.saving = true;
        state.error = "";
      })
      .addCase(createAttendance.fulfilled, (state, action) => {
        state.saving = false;
        state.list.unshift(action.payload);
      })
      .addCase(completeAttendance.pending, (state) => {
        state.saving = true;
        state.error = "";
      })
      .addCase(completeAttendance.fulfilled, (state, action) => {
        state.saving = false;
        state.list = state.list.map((record) =>
          record.id === action.payload.id ? action.payload : record
        );
      })
      .addCase(completeAttendance.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload || "Failed to complete attendance";
      })
      .addCase(createAttendance.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload || "Failed to save attendance";
      });
  },
});

export const { clearAttendanceError } = attendanceSlice.actions;

export const selectAttendanceList = (state) => state.attendance.list;
export const selectAttendanceLoading = (state) => state.attendance.loading;
export const selectAttendanceSaving = (state) => state.attendance.saving;
export const selectAttendanceError = (state) => state.attendance.error;

export default attendanceSlice.reducer;





// // src/store/slices/attendanceSlice.js
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import api from "../../services/api";

// // ✅ Mapper to ensure consistent field names between Backend and Frontend
// const mapAttendanceRecord = (record) => ({
//   ...record,
//   // Map user IDs
//   userId: record.user_id || record.userId || null,
//   // Map photos
//   punchInPhoto: record.punch_in_photo || record.punchInPhoto || null,
//   punchOutPhoto: record.punch_out_photo || record.punchOutPhoto || null,
//   // Map timings
//   punchIn: record.punch_in || record.punchIn || null,
//   punchOut: record.punch_out || record.punchOut || null,
//   // Map shift data
//   isLate: record.is_late || record.isLate || false,
//   lateByMinutes: record.late_by_minutes || record.lateByMinutes || 0,
//   earlyExitMinutes: record.early_exit_minutes || record.earlyExitMinutes || 0,
//   shiftName: record.shift_name || record.shiftName || null,
// });

// export const fetchAttendance = createAsyncThunk(
//   "attendance/fetch",
//   async (_, { rejectWithValue }) => {
//     try {
//       const { data } = await api.get("/attendance");
//       // Ensure data is an array
//       const list = Array.isArray(data) ? data : (data?.data || []);
//       return list.map(mapAttendanceRecord);
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.detail || "Failed to load attendance"
//       );
//     }
//   }
// );

// export const createAttendance = createAsyncThunk(
//   "attendance/create",
//   async (payload, { rejectWithValue }) => {
//     try {
//       const { data } = await api.post("/attendance", payload);
//       return mapAttendanceRecord(data);
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.detail || "Failed to save attendance"
//       );
//     }
//   }
// );

// const initialState = {
//   list: [],
//   loading: false,
//   saving: false,
//   error: "",
// };

// const attendanceSlice = createSlice({
//   name: "attendance",
//   initialState,
//   reducers: {
//     clearAttendanceError(state) {
//       state.error = "";
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchAttendance.pending, (state) => {
//         state.loading = true;
//         state.error = "";
//       })
//       .addCase(fetchAttendance.fulfilled, (state, action) => {
//         state.loading = false;
//         state.list = action.payload || [];
//       })
//       .addCase(fetchAttendance.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || "Failed to load attendance";
//       })
//       .addCase(createAttendance.pending, (state) => {
//         state.saving = true;
//         state.error = "";
//       })
//       .addCase(createAttendance.fulfilled, (state, action) => {
//         state.saving = false;
//         state.list.unshift(action.payload);
//       })
//       .addCase(createAttendance.rejected, (state, action) => {
//         state.saving = false;
//         state.error = action.payload || "Failed to save attendance";
//       });
//   },
// });

// export const { clearAttendanceError } = attendanceSlice.actions;

// export const selectAttendanceList = (state) => state.attendance.list;
// export const selectAttendanceLoading = (state) => state.attendance.loading;
// export const selectAttendanceSaving = (state) => state.attendance.saving;
// export const selectAttendanceError = (state) => state.attendance.error;

// export default attendanceSlice.reducer;