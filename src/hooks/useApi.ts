import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'

// Hook générique pour les appels API
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = [],
  options: {
    immediate?: boolean
    onSuccess?: (data: T) => void
    onError?: (error: any) => void
    showErrorToast?: boolean
  } = {}
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<any>(null)

  const {
    immediate = true,
    onSuccess,
    onError,
    showErrorToast = true
  } = options

  const execute = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiCall()
      setData(result)
      onSuccess?.(result)
      return result
    } catch (err: any) {
      setError(err)
      onError?.(err)
      
      if (showErrorToast) {
        const message = err.response?.data?.message || err.message || 'Une erreur est survenue'
        toast.error(message)
      }
      
      throw err
    } finally {
      setLoading(false)
    }
  }, dependencies)

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, dependencies)

  const retry = useCallback(() => {
    execute()
  }, [execute])

  return {
    data,
    loading,
    error,
    execute,
    retry
  }
}

// Hook pour les données paginées
export function usePaginatedApi<T>(
  apiCall: (page: number, perPage: number, ...args: any[]) => Promise<{
    data: T[]
    current_page: number
    last_page: number
    total: number
  }>,
  dependencies: any[] = [],
  options: {
    initialPage?: number
    perPage?: number
    immediate?: boolean
  } = {}
) {
  const [data, setData] = useState<T[]>([])
  const [pagination, setPagination] = useState({
    current_page: options.initialPage || 1,
    last_page: 1,
    total: 0,
    per_page: options.perPage || 10
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<any>(null)

  const fetchData = useCallback(async (page: number = pagination.current_page) => {
    try {
      setLoading(true)
      setError(null)
      
      const result = await apiCall(page, pagination.per_page, ...dependencies)
      
      setData(result.data)
      setPagination({
        current_page: result.current_page,
        last_page: result.last_page,
        total: result.total,
        per_page: pagination.per_page
      })
      
      return result
    } catch (err: any) {
      setError(err)
      const message = err.response?.data?.message || 'Erreur lors du chargement des données'
      toast.error(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [apiCall, pagination.per_page, ...dependencies])

  useEffect(() => {
    if (options.immediate !== false) {
      fetchData(1)
    }
  }, dependencies)

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= pagination.last_page) {
      fetchData(page)
    }
  }, [fetchData, pagination.last_page])

  const nextPage = useCallback(() => {
    if (pagination.current_page < pagination.last_page) {
      goToPage(pagination.current_page + 1)
    }
  }, [goToPage, pagination])

  const previousPage = useCallback(() => {
    if (pagination.current_page > 1) {
      goToPage(pagination.current_page - 1)
    }
  }, [goToPage, pagination])

  const refresh = useCallback(() => {
    fetchData(pagination.current_page)
  }, [fetchData, pagination.current_page])

  return {
    data,
    pagination,
    loading,
    error,
    goToPage,
    nextPage,
    previousPage,
    refresh,
    fetchData
  }
}

// Hook pour les formulaires avec API
export function useApiForm<T extends Record<string, any>>(
  submitFunction: (data: T) => Promise<any>,
  options: {
    onSuccess?: (result: any) => void
    onError?: (error: any) => void
    resetOnSuccess?: boolean
    showSuccessToast?: boolean
    showErrorToast?: boolean
  } = {}
) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<any>(null)
  const [formData, setFormData] = useState<Partial<T>>({})

  const {
    onSuccess,
    onError,
    resetOnSuccess = false,
    showSuccessToast = true,
    showErrorToast = true
  } = options

  const updateField = useCallback((field: keyof T, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Effacer l'erreur quand l'utilisateur modifie un champ
    if (error) {
      setError(null)
    }
  }, [error])

  const updateFormData = useCallback((data: Partial<T>) => {
    setFormData(prev => ({ ...prev, ...data }))
    if (error) {
      setError(null)
    }
  }, [error])

  const resetForm = useCallback(() => {
    setFormData({})
    setError(null)
  }, [])

  const submit = useCallback(async (overrideData?: Partial<T>) => {
    try {
      setLoading(true)
      setError(null)
      
      const dataToSubmit = { ...formData, ...overrideData } as T
      const result = await submitFunction(dataToSubmit)
      
      if (showSuccessToast) {
        toast.success('Opération réussie')
      }
      
      if (resetOnSuccess) {
        resetForm()
      }
      
      onSuccess?.(result)
      return result
    } catch (err: any) {
      setError(err)
      onError?.(err)
      
      if (showErrorToast) {
        const message = err.response?.data?.message || 'Une erreur est survenue'
        toast.error(message)
      }
      
      throw err
    } finally {
      setLoading(false)
    }
  }, [formData, submitFunction, onSuccess, onError, resetOnSuccess, showSuccessToast, showErrorToast, resetForm])

  return {
    formData,
    loading,
    error,
    updateField,
    updateFormData,
    resetForm,
    submit
  }
}

// Hook pour la recherche avec debounce
export function useSearchApi<T>(
  searchFunction: (query: string, ...args: any[]) => Promise<T[]>,
  dependencies: any[] = [],
  options: {
    debounceMs?: number
    minLength?: number
  } = {}
) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<T[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<any>(null)

  const { debounceMs = 300, minLength = 2 } = options

  // Debounce de la recherche
  useEffect(() => {
    if (query.length < minLength) {
      setResults([])
      return
    }

    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true)
        setError(null)
        const searchResults = await searchFunction(query, ...dependencies)
        setResults(searchResults)
      } catch (err: any) {
        setError(err)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, debounceMs)

    return () => clearTimeout(timeoutId)
  }, [query, searchFunction, debounceMs, minLength, ...dependencies])

  const clearSearch = useCallback(() => {
    setQuery('')
    setResults([])
    setError(null)
  }, [])

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    clearSearch
  }
}

// Hook pour les actions optimistes
export function useOptimisticUpdate<T>(
  initialData: T[],
  updateFunction: (item: T) => Promise<T>,
  deleteFunction?: (id: number) => Promise<void>
) {
  const [data, setData] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)

  // Mise à jour optimiste
  const optimisticUpdate = useCallback(async (item: T, index: number) => {
    // Mise à jour immédiate de l'UI
    const newData = [...data]
    newData[index] = item
    setData(newData)

    try {
      setLoading(true)
      const updatedItem = await updateFunction(item)
      
      // Mise à jour avec les données du serveur
      const finalData = [...data]
      finalData[index] = updatedItem
      setData(finalData)
      
      return updatedItem
    } catch (error) {
      // Annuler la mise à jour en cas d'erreur
      setData(data)
      toast.error('Erreur lors de la mise à jour')
      throw error
    } finally {
      setLoading(false)
    }
  }, [data, updateFunction])

  // Suppression optimiste
  const optimisticDelete = useCallback(async (id: number) => {
    if (!deleteFunction) return

    const itemIndex = data.findIndex((item: any) => item.id === id)
    if (itemIndex === -1) return

    const itemToRestore = data[itemIndex]
    
    // Suppression immédiate de l'UI
    setData(data.filter((item: any) => item.id !== id))

    try {
      setLoading(true)
      await deleteFunction(id)
      toast.success('Élément supprimé')
    } catch (error) {
      // Restaurer l'élément en cas d'erreur
      const newData = [...data]
      newData.splice(itemIndex, 0, itemToRestore)
      setData(newData)
      toast.error('Erreur lors de la suppression')
      throw error
    } finally {
      setLoading(false)
    }
  }, [data, deleteFunction])

  return {
    data,
    setData,
    loading,
    optimisticUpdate,
    optimisticDelete
  }
}

// Hook pour la synchronisation en temps réel
export function useRealTimeData<T>(
  fetchFunction: () => Promise<T>,
  intervalMs: number = 30000,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const result = await fetchFunction()
      setData(result)
      setLastUpdate(new Date())
    } catch (error) {
      console.error('Erreur lors de la mise à jour des données en temps réel:', error)
    } finally {
      setLoading(false)
    }
  }, [fetchFunction])

  useEffect(() => {
    // Fetch initial
    fetchData()

    // Setup interval
    const intervalId = setInterval(fetchData, intervalMs)

    return () => clearInterval(intervalId)
  }, [fetchData, intervalMs, ...dependencies])

  return {
    data,
    loading,
    lastUpdate,
    refresh: fetchData
  }
}