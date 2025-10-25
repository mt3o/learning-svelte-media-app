<!-- Parental Dashboard Header -->
<section class="mb-8">
	<div class="flex flex-col md:flex-row justify-between items-start md:items-center">
		<div>
			<h1 class="text-3xl font-bold mb-2 flex items-center">
				<i data-feather="shield" class="mr-2 text-rose-500"></i>
				Parental Dashboard
			</h1>
			<p class="text-gray-400">Manage family content and restrictions</p>
		</div>
		<button class="mt-4 md:mt-0 bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg font-medium transition">
			<i data-feather="plus" class="mr-2"></i> Add Family Member
		</button>
	</div>
</section>


  <style>

        input:checked + .toggle-bg:after {
            transform: translateX(100%);
            @apply border-white;
        }
        input:checked + .toggle-bg {
            @apply bg-rose-500 border-rose-500;
        }
    </style>
