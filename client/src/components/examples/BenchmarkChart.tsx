import BenchmarkChart from '../BenchmarkChart';

export default function BenchmarkChartExample() {
  // todo: remove mock functionality
  const mockUserCompany = {
    name: "Tech Precision",
    revenue: 28.5,
    ebit: 4.2
  };

  // todo: remove mock functionality  
  const mockCompetitors = [
    { name: "DMG Mori", revenue: 2890.0, ebit: 145.2 },
    { name: "Okuma Corp", revenue: 1450.6, ebit: 98.7 },
    { name: "Yamazaki Mazak", revenue: 3200.8, ebit: 210.5 },
    { name: "FANUC Corp", revenue: 6150.3, ebit: 985.1 }
  ];

  return <BenchmarkChart userCompany={mockUserCompany} competitors={mockCompetitors} />;
}