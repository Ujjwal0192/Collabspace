import React, { useContext, useEffect, useState } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/userContext";
import DashBoardLayout from "../../components/layout/DashBoardLayout";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import InfoCard from "../../components/cards/InfoCard";
import { addThousandsSeperator } from "../../utils/helper";
import { LuArrowRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import TableListTable from "../../components/layout/TableListTable";
import CustomPieChart from "../../components/charts/CustomPieChart";
import CustomBarChart from "../../components/charts/CustomBarChart";
import { SkeletonStatCards, SkeletonCharts, SkeletonTableRows } from "../../components/skeleton/SkeletonCard";

const COLORS = ["#8D51FF", "#00B8DB", "#7BCE00"];

const DashBoard = () => {
  useUserAuth();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const prepareChartData = (data) => {
    if (!data) { setPieChartData([]); setBarChartData([]); return; }

    const counts = data.counts || {};
    setPieChartData([
      { status: "Pending", count: counts.pending ?? 0 },
      { status: "In Progress", count: counts.inProgress ?? 0 },
      { status: "Completed", count: counts.completed ?? 0 },
    ]);

    const recent = Array.isArray(data.recent) ? data.recent : [];
    const priorityCounts = recent.reduce((acc, t) => {
      const p = (t.priority || "").toLowerCase();
      if (p === "low") acc.Low += 1;
      else if (p === "medium") acc.Medium += 1;
      else if (p === "high") acc.High += 1;
      return acc;
    }, { Low: 0, Medium: 0, High: 0 });

    setBarChartData([
      { priority: "Low", count: priorityCounts.Low },
      { priority: "Medium", count: priorityCounts.Medium },
      { priority: "High", count: priorityCounts.High },
    ]);
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.TASKS.GET_DASHBOARD_DATA);
      if (response?.data) {
        setDashboardData(response.data);
        prepareChartData(response.data);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  const counts = dashboardData?.counts || {};

  return (
    <DashBoardLayout activeMenu="Dashboard">
      <div className="card my-5">
        <h2 className="text-xl md:text-2xl">Good Morning! {user?.name}</h2>
        <p className="text-xs md:text-[13px] text-gray-400 mt-1.5">
          {moment().format("dddd Do MMM YYYY")}
        </p>

        {loading ? (
          <SkeletonStatCards />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6 mt-5">
            <InfoCard label="Total Tasks" value={addThousandsSeperator(counts.total ?? 0)} color="bg-primary" />
            <InfoCard label="Pending Tasks" value={addThousandsSeperator(counts.pending ?? 0)} color="bg-violet-500" />
            <InfoCard label="In Progress" value={addThousandsSeperator(counts.inProgress ?? 0)} color="bg-yellow-500" />
            <InfoCard label="Completed" value={addThousandsSeperator(counts.completed ?? 0)} color="bg-green-500" />
          </div>
        )}
      </div>

      {loading ? (
        <SkeletonCharts />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 my-4 md:my-6">
          <div className="card">
            <h5>Task Distribution</h5>
            <CustomPieChart data={pieChartData} colors={COLORS} />
          </div>
          <div className="card">
            <h5>Priority Breakdown</h5>
            <CustomBarChart data={barChartData} colors={COLORS} xKey="priority" barKey="count" />
          </div>

          <div className="md:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between">
                <h5 className="text-lg">Recent Tasks</h5>
                <button className="card-btn" onClick={() => navigate("/admin/tasks")}>
                  See All <LuArrowRight className="text-base" />
                </button>
              </div>
              <TableListTable tableData={dashboardData?.recent || []} />
            </div>
          </div>
        </div>
      )}
    </DashBoardLayout>
  );
};

export default DashBoard;
