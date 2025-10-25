<script>
    import DashboardHeader from './subcomponents/DashboardHeader.svelte';
    import Main from '$lib/components/Main.svelte';
    import Family from './subcomponents/Family.svelte';
    import TimeManagement from './subcomponents/TimeManagement.svelte';
    import ActivityReports from './subcomponents/ActivityReports.svelte';
</script>

<Main >

    <DashboardHeader />

    <Family />

    <TimeManagement />

    <ActivityReports />

</Main>
