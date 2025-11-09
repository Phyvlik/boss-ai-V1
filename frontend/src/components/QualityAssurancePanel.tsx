import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Activity,
  Bug,
  Shield,
  Code,
  GitBranch,
  PlayCircle,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  FileCode,
  Zap,
  Target,
  AlertCircle,
  CheckCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface TestResult {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'running' | 'skipped';
  duration: string;
  timestamp: string;
  suite: string;
}

interface Bug {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  assignee: string;
  createdAt: string;
  priority: number;
}

interface Pipeline {
  id: string;
  branch: string;
  status: 'success' | 'failed' | 'running' | 'pending';
  commit: string;
  author: string;
  timestamp: string;
  duration: string;
}

export function QualityAssurancePanel() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const testResults: TestResult[] = [
    { id: '1', name: 'Inventory CRUD Operations', status: 'passed', duration: '2.3s', timestamp: '2 mins ago', suite: 'Integration' },
    { id: '2', name: 'User Authentication Flow', status: 'passed', duration: '1.8s', timestamp: '5 mins ago', suite: 'E2E' },
    { id: '3', name: 'API Rate Limiting', status: 'failed', duration: '0.5s', timestamp: '8 mins ago', suite: 'Unit' },
    { id: '4', name: 'Scheduling Drag & Drop', status: 'passed', duration: '3.1s', timestamp: '12 mins ago', suite: 'E2E' },
    { id: '5', name: 'Voice Call Integration', status: 'running', duration: '...', timestamp: 'now', suite: 'Integration' },
    { id: '6', name: 'Email Template Rendering', status: 'passed', duration: '1.2s', timestamp: '15 mins ago', suite: 'Unit' },
  ];

  const bugs: Bug[] = [
    { id: 'BUG-1247', title: 'Schedule overlap not detected', severity: 'critical', status: 'in-progress', assignee: 'Sarah Chen', createdAt: '2 hours ago', priority: 1 },
    { id: 'BUG-1246', title: 'Inventory count mismatch on refresh', severity: 'high', status: 'open', assignee: 'Mike Rodriguez', createdAt: '4 hours ago', priority: 2 },
    { id: 'BUG-1245', title: 'Chart tooltip position incorrect', severity: 'medium', status: 'resolved', assignee: 'Emma Liu', createdAt: '1 day ago', priority: 3 },
    { id: 'BUG-1244', title: 'Dark mode toggle delay', severity: 'low', status: 'closed', assignee: 'Alex Kumar', createdAt: '2 days ago', priority: 4 },
  ];

  const pipelines: Pipeline[] = [
    { id: '1', branch: 'main', status: 'success', commit: 'a7f3c21', author: 'Sarah Chen', timestamp: '10 mins ago', duration: '4m 32s' },
    { id: '2', branch: 'feature/voice-calls', status: 'running', commit: 'b2e4d89', author: 'Mike Rodriguez', timestamp: '2 mins ago', duration: '...' },
    { id: '3', branch: 'fix/inventory-bug', status: 'success', commit: 'c9a1f45', author: 'Emma Liu', timestamp: '1 hour ago', duration: '5m 18s' },
    { id: '4', branch: 'refactor/scheduling', status: 'failed', commit: 'd3b7e12', author: 'Alex Kumar', timestamp: '2 hours ago', duration: '3m 45s' },
  ];

  // Metrics
  const testCoverage = 87;
  const passRate = 94;
  const codeQuality = 92;
  const totalTests = 1247;
  const passedTests = 1173;
  const failedTests = 8;
  const runningTests = 3;
  const skippedTests = 63;
  const openBugs = 12;
  const criticalBugs = 2;
  const avgResolutionTime = '4.2h';
  const deploymentFrequency = '8/week';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
      case 'success':
      case 'resolved':
      case 'closed':
        return 'text-green-600 bg-green-500/10 border-green-500/20';
      case 'failed':
      case 'critical':
        return 'text-red-600 bg-red-500/10 border-red-500/20';
      case 'running':
      case 'in-progress':
        return 'text-blue-600 bg-blue-500/10 border-blue-500/20';
      case 'high':
        return 'text-orange-600 bg-orange-500/10 border-orange-500/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20';
      case 'low':
        return 'text-gray-600 bg-gray-500/10 border-gray-500/20';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
      case 'success':
      case 'resolved':
      case 'closed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'failed':
        return <XCircle className="w-4 h-4" />;
      case 'running':
      case 'in-progress':
        return <Clock className="w-4 h-4 animate-spin" />;
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h2 className="text-2xl flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              Quality Assurance
            </h2>
            <p className="text-muted-foreground mt-1 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Automated testing • CI/CD pipeline • Code quality metrics
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <PlayCircle className="w-4 h-4" />
              Run All Tests
            </Button>
            <Button className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
              <Bug className="w-4 h-4" />
              Report Bug
            </Button>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-l-4 border-l-emerald-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Test Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{testCoverage}%</span>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +2.3%
                    </Badge>
                  </div>
                  <Progress value={testCoverage} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <CheckCheck className="w-4 h-4" />
                  Pass Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{passRate}%</span>
                    <span className="text-sm text-muted-foreground">{passedTests}/{totalTests}</span>
                  </div>
                  <Progress value={passRate} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-l-4 border-l-red-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <Bug className="w-4 h-4" />
                  Open Bugs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{openBugs}</span>
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {criticalBugs} critical
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Avg resolution: {avgResolutionTime}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Code Quality
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{codeQuality}</span>
                    <Badge variant="outline" className="text-xs">Grade A</Badge>
                  </div>
                  <Progress value={codeQuality} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="overview" className="gap-2">
              <Activity className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="tests" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Tests
            </TabsTrigger>
            <TabsTrigger value="bugs" className="gap-2">
              <Bug className="w-4 h-4" />
              Bugs
            </TabsTrigger>
            <TabsTrigger value="pipeline" className="gap-2">
              <GitBranch className="w-4 h-4" />
              Pipeline
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Test Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Test Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Passed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{passedTests}</span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((passedTests / totalTests) * 100)}%
                        </span>
                      </div>
                    </div>
                    <Progress value={(passedTests / totalTests) * 100} className="h-2 bg-green-500/20" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span className="text-sm">Failed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{failedTests}</span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((failedTests / totalTests) * 100)}%
                        </span>
                      </div>
                    </div>
                    <Progress value={(failedTests / totalTests) * 100} className="h-2 bg-red-500/20" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">Running</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{runningTests}</span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((runningTests / totalTests) * 100)}%
                        </span>
                      </div>
                    </div>
                    <Progress value={(runningTests / totalTests) * 100} className="h-2 bg-blue-500/20" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-gray-600" />
                        <span className="text-sm">Skipped</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{skippedTests}</span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((skippedTests / totalTests) * 100)}%
                        </span>
                      </div>
                    </div>
                    <Progress value={(skippedTests / totalTests) * 100} className="h-2 bg-gray-500/20" />
                  </div>
                </CardContent>
              </Card>

              {/* Quality Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Quality Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Lines of Code</p>
                      <p className="text-2xl font-bold">24,567</p>
                      <Badge variant="secondary" className="text-xs gap-1">
                        <TrendingUp className="w-3 h-3" />
                        +1,234
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Maintainability</p>
                      <p className="text-2xl font-bold">A</p>
                      <Badge variant="outline" className="text-xs bg-green-500/10 text-green-600 border-green-500/20">
                        Excellent
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Technical Debt</p>
                      <p className="text-2xl font-bold">2.3d</p>
                      <Badge variant="outline" className="text-xs bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                        Moderate
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Code Smells</p>
                      <p className="text-2xl font-bold">12</p>
                      <Badge variant="outline" className="text-xs bg-orange-500/10 text-orange-600 border-orange-500/20">
                        Review
                      </Badge>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Security Issues</span>
                      <span className="font-medium">0 vulnerabilities</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Deployment Frequency</span>
                      <span className="font-medium">{deploymentFrequency}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Change Failure Rate</span>
                      <span className="font-medium">2.1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Test Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {testResults.slice(0, 4).map((test, index) => (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`${getStatusColor(test.status)} p-2 rounded-lg`}>
                          {getStatusIcon(test.status)}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{test.name}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="secondary" className="text-xs">{test.suite}</Badge>
                            <span>•</span>
                            <span>{test.duration}</span>
                            <span>•</span>
                            <span>{test.timestamp}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusColor(test.status)}>
                        {test.status}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tests Tab */}
          <TabsContent value="tests" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Test Results</h3>
                <p className="text-sm text-muted-foreground">
                  {totalTests} total tests • {passedTests} passed • {failedTests} failed
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <FileCode className="w-4 h-4" />
                View Coverage Report
              </Button>
            </div>

            <div className="grid gap-3">
              {testResults.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`${getStatusColor(test.status)} p-2 rounded-lg`}>
                            {getStatusIcon(test.status)}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{test.name}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <Badge variant="secondary" className="text-xs">{test.suite}</Badge>
                              <span>•</span>
                              <Clock className="w-3 h-3" />
                              <span>{test.duration}</span>
                              <span>•</span>
                              <span>{test.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getStatusColor(test.status)}>
                            {test.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Bugs Tab */}
          <TabsContent value="bugs" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Bug Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  {openBugs} open • {criticalBugs} critical priority
                </p>
              </div>
              <Button className="gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700">
                <Bug className="w-4 h-4" />
                Create Bug Report
              </Button>
            </div>

            <div className="grid gap-3">
              {bugs.map((bug, index) => (
                <motion.div
                  key={bug.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1">
                          <div className={`${getStatusColor(bug.severity)} p-2 rounded-lg mt-1`}>
                            {getStatusIcon(bug.severity)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-mono text-muted-foreground">{bug.id}</span>
                              <Badge variant="outline" className={getStatusColor(bug.severity)}>
                                {bug.severity}
                              </Badge>
                            </div>
                            <p className="font-medium mb-2">{bug.title}</p>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>Assigned to {bug.assignee}</span>
                              <span>•</span>
                              <span>{bug.createdAt}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getStatusColor(bug.status)}>
                            {bug.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Pipeline Tab */}
          <TabsContent value="pipeline" className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">CI/CD Pipeline</h3>
                <p className="text-sm text-muted-foreground">
                  Recent deployments and build status
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <GitBranch className="w-4 h-4" />
                View All Branches
              </Button>
            </div>

            <div className="grid gap-3">
              {pipelines.map((pipeline, index) => (
                <motion.div
                  key={pipeline.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`${getStatusColor(pipeline.status)} p-2 rounded-lg`}>
                            {getStatusIcon(pipeline.status)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <GitBranch className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium">{pipeline.branch}</span>
                              <span className="text-sm font-mono text-muted-foreground">
                                #{pipeline.commit}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>{pipeline.author}</span>
                              <span>•</span>
                              <Clock className="w-3 h-3" />
                              <span>{pipeline.duration}</span>
                              <span>•</span>
                              <span>{pipeline.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getStatusColor(pipeline.status)}>
                            {pipeline.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            Logs
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom Stats */}
        <Card className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border-emerald-500/20">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Test Reliability</p>
                  <p className="text-xl font-bold">99.2%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg Build Time</p>
                  <p className="text-xl font-bold">4m 32s</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tests per Day</p>
                  <p className="text-xl font-bold">347</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                  <p className="text-xl font-bold">96.8%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
