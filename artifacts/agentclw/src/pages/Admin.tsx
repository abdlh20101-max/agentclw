import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  useGetAdminStats, 
  getGetAdminStatsQueryKey,
  useGetAgentLogs,
  getGetAgentLogsQueryKey,
  useListApiKeys,
  getListApiKeysQueryKey,
  useCreateApiKey,
  useDeleteApiKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { 
  KeyRound, 
  Activity, 
  Zap, 
  Clock, 
  Plus, 
  Trash2, 
  Server,
  Loader2,
  PieChart as PieChartIcon
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";

export default function Admin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isCreateKeyOpen, setIsCreateKeyOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");

  const { data: stats, isLoading: statsLoading } = useGetAdminStats({
    query: { queryKey: getGetAdminStatsQueryKey() }
  });

  const { data: logs, isLoading: logsLoading } = useGetAgentLogs({ limit: 10 }, {
    query: { queryKey: getGetAgentLogsQueryKey({ limit: 10 }) }
  });

  const { data: apiKeys, isLoading: keysLoading } = useListApiKeys({
    query: { queryKey: getListApiKeysQueryKey() }
  });

  const createKey = useCreateApiKey();
  const deleteKey = useDeleteApiKey();

  const handleCreateKey = async () => {
    if (!newKeyName.trim()) return;
    try {
      await createKey.mutateAsync({ data: { name: newKeyName } });
      queryClient.invalidateQueries({ queryKey: getListApiKeysQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
      setIsCreateKeyOpen(false);
      setNewKeyName("");
      toast({ title: "API Key Created", description: "Your new API key is ready to use." });
    } catch (e) {
      toast({ title: "Error", description: "Failed to create API key.", variant: "destructive" });
    }
  };

  const handleDeleteKey = async (id: number) => {
    if (!confirm("Are you sure you want to delete this API key? This action cannot be undone.")) return;
    try {
      await deleteKey.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListApiKeysQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
      toast({ title: "API Key Deleted" });
    } catch (e) {
      toast({ title: "Error", description: "Failed to delete API key.", variant: "destructive" });
    }
  };

  const COLORS = ['#00d4ff', '#3b82f6', '#8b5cf6', '#d946ef', '#f59e0b'];

  if (statsLoading || logsLoading || keysLoading) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center h-[50vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-mono flex items-center gap-3">
              <Server className="text-primary w-8 h-8" /> 
              console
            </h1>
            <p className="text-muted-foreground mt-2">Manage your API keys and monitor usage across all agents.</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Calls</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono">{stats?.totalCalls?.toLocaleString() || 0}</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Calls Today</CardTitle>
              <Zap className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono">{stats?.callsToday?.toLocaleString() || 0}</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Keys</CardTitle>
              <KeyRound className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono">{stats?.totalKeys || 0}</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Keys</CardTitle>
              <div className="h-4 w-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono">{stats?.activeKeys || 0}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Chart */}
          <Card className="bg-card border-border shadow-md col-span-1">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-muted-foreground" />
                Agent Usage
              </CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center items-center h-[250px]">
              {stats?.agentBreakdown && stats.agentBreakdown.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.agentBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="calls"
                      nameKey="agent"
                    >
                      {stats.agentBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-muted-foreground text-sm">No usage data available</div>
              )}
            </CardContent>
          </Card>

          {/* Activity Feed */}
          <Card className="bg-card border-border shadow-md col-span-1 lg:col-span-2 flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-muted-foreground" />
                Recent Logs
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
              <div className="space-y-4">
                {logs && logs.length > 0 ? logs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-background/50">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${log.success ? 'bg-emerald-500' : 'bg-red-500'}`} />
                      <div>
                        <div className="font-mono text-sm font-medium">{log.agentType}</div>
                        <div className="text-xs text-muted-foreground">Key: {log.apiKeyName}</div>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <div className="hidden sm:block">
                        <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                          <Clock className="w-3 h-3" /> {log.processingMs}ms
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end mt-1">
                          <Zap className="w-3 h-3" /> {log.tokensUsed} tokens
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {format(new Date(log.createdAt), 'HH:mm:ss')}
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-muted-foreground text-sm">No recent activity</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* API Keys Table */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-muted-foreground" />
              API Keys
            </CardTitle>
            <Dialog open={isCreateKeyOpen} onOpenChange={setIsCreateKeyOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" /> Create Key
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] border-border bg-card">
                <DialogHeader>
                  <DialogTitle>Create API Key</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Key Name</label>
                    <Input 
                      placeholder="e.g. Production Env" 
                      value={newKeyName}
                      onChange={(e) => setNewKeyName(e.target.value)}
                      autoFocus
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <Button variant="outline" onClick={() => setIsCreateKeyOpen(false)}>Cancel</Button>
                  <Button onClick={handleCreateKey} disabled={!newKeyName.trim() || createKey.isPending}>
                    {createKey.isPending ? "Creating..." : "Create"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-border overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Calls</TableHead>
                    <TableHead className="text-right">Created</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {apiKeys && apiKeys.length > 0 ? apiKeys.map((key) => (
                    <TableRow key={key.id}>
                      <TableCell className="font-medium">{key.name}</TableCell>
                      <TableCell className="font-mono text-muted-foreground">{key.key}</TableCell>
                      <TableCell>
                        {key.active ? (
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Active</Badge>
                        ) : (
                          <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">Revoked</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-mono">{key.totalCalls.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-muted-foreground text-sm">
                        {format(new Date(key.createdAt), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDeleteKey(key.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                        No API keys found. Create one to get started.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
